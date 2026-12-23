import { useState, useRef } from "react";
import { LockKeyhole, ShieldAlert, ShieldCheck } from "lucide-react";
import { SakugaToast } from "./sakuga/vfxtoast";

import type { ActiveRound, RevealResponse } from "@/lib/game-api";
import { verifyReveal } from "@/lib/commitment";
import { SakugaButton } from "./sakuga/vfxbutton";

type Props = {
  round: ActiveRound | null;
  revealed: RevealResponse | null;
  isCommitting: boolean;
  isRevealing: boolean;
  verification: boolean | null;
  error: string | null;
  onVerificationChange: (value: boolean) => void;
};

export function FairnessPanel({
  round,
  revealed,
  isCommitting,
  isRevealing,
  verification,
  error,
  onVerificationChange,
}: Props) {
  const [isChecking, setIsChecking] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const toastRef = useRef(null);

  const status = isCommitting
    ? "CREATING COMMITMENT"
    : isRevealing
      ? "REVEALING MOVE"
      : revealed && verification === null
        ? "VERIFYING"
        : verification === true
          ? "VERIFIED"
          : verification === false
            ? "FAILED"
            : round
              ? "COMMITMENT LOCKED"
              : "WAITING";

  const handleVerify = async () => {
    if (!round || !revealed || isChecking) return;

    setIsChecking(true);

    try {
      const result = await verifyReveal(round, revealed);
      onVerificationChange(result);
    } catch {
      onVerificationChange(false);
    } finally {
      setIsChecking(false);
    }
  };

  const handleCopy = async () => {
    if (!round) return;

    const proof = {
      protocol: "HMAC-SHA256",
      protocolVersion: round.protocolVersion,
      roundId: round.roundId,
      commitment: round.commitment,
      reveal: revealed
        ? {
            move: revealed.move,
            nonce: revealed.nonce,
            hmacKey: revealed.hmacKey,
            commitment: revealed.commitment,
          }
        : null,
    };

    try {
      await navigator.clipboard.writeText(JSON.stringify(proof, null, 2));
      setCopyStatus("COPIED");
      toastRef.current?.show("COPIED!");
    } catch {
      setCopyStatus("COPY FAILED");
    }
  };

  return (
    <aside className="sk-border flex flex-col h-fit max-h-[600px] w-full bg-[var(--sk-card)] p-7 text-[var(--sk-ink)] sm:p-5">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <LockKeyhole size={18} />
          <h2 className="text-sm font-black tracking-widest">FAIRNESS</h2>
        </div>

        <span className="text-[10px] font-black tracking-widest opacity-50">
          PROTOCOL V1
        </span>
      </div>

      <div className="mb-4 flex items-center gap-2">
        {verification === true ? (
          <ShieldCheck className="text-emerald-400" size={19} />
        ) : verification === false ? (
          <ShieldAlert className="text-red-400" size={19} />
        ) : (
          <LockKeyhole className="opacity-50" size={19} />
        )}

        <span
          className={`text-xs font-black tracking-widest ${
            verification === true
              ? "text-emerald-400"
              : verification === false
                ? "text-red-400"
                : "opacity-60"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <p className="mb-2 text-[10px] font-bold tracking-widest opacity-50">
            SERVER COMMITMENT
          </p>

          <div className="sk-border break-all bg-black/5 p-3 font-mono text-[10px] leading-relaxed dark:bg-white/5">
            {isCommitting
              ? "GENERATING..."
              : (round?.commitment ?? "WAITING FOR COMMITMENT")}
          </div>

          <p className="mt-2 text-[10px] leading-relaxed opacity-50">
            This hash is generated before you choose your move.
          </p>
        </div>

        {revealed && (
          <>
            <div className="border-t border-current/10 pt-4">
              <p className="mb-2 text-[10px] font-bold tracking-widest opacity-50">
                REVEALED CPU MOVE
              </p>
              <p className="text-lg font-black text-rose-400">
                {revealed.move.label}
              </p>
            </div>

            <div>
              <p className="mb-1 text-[10px] font-bold tracking-widest opacity-50">
                NONCE
              </p>
              <p className="break-all font-mono text-[10px] opacity-70">
                {revealed.nonce}
              </p>
            </div>

            <div>
              <p className="mb-1 text-[10px] font-bold tracking-widest opacity-50">
                HMAC KEY
              </p>
              <p className="break-all font-mono text-[10px] opacity-70">
                {revealed.hmacKey}
              </p>
            </div>

            <div className="border-t border-current/10 pt-4">
              <SakugaButton
                type="button"
                block
                disabled={isChecking}
                onClick={handleVerify}
              >
                {isChecking ? "VERIFYING..." : "VERIFY AGAIN"}
              </SakugaButton>
            </div>
          </>
        )}

        {error && (
          <p className="break-words text-xs text-red-400" role="alert">
            {error}
          </p>
        )}

        {round && (
          <SakugaButton block type="button" onClick={handleCopy}>
            {copyStatus || (revealed ? "COPY PROOF" : "COPY")}
          </SakugaButton>
        )}
      </div>
      <SakugaToast toastRef={toastRef} />
    </aside>
  );
}
