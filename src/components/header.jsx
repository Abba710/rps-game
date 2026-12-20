function Navigation({ setPage }) {
  return (
    <div className={" flex justify-end"}>
      <sakuga-tabs>
        <option onClick={() => console.log("home")}>
          <p className="font-['Nunito_Sans'] text-3xl font-black tracking-[-0.04em] leading-none">
            Home
          </p>
        </option>
        <option onClick={() => setPage("profile")}>Settings</option>
      </sakuga-tabs>
    </div>
  );
}

function AppTitle() {
  return (
    <div className="flex border-black border-5">
      <h1 className="font-['Nunito_Sans'] text-5xl font-black tracking-[-0.04em] leading-none">
        Janken+
      </h1>
    </div>
  );
}

function Info({ roundCount, playerCount, pcCount }) {
  return (
    <div className="flex flex-col gap-1 items-center justify-center">
      <h2 className="font-['Nunito_Sans'] text-3xl font-black tracking-[-0.04em] leading-none">
        Round {roundCount}
      </h2>
      <h3 className="font-['Nunito_Sans'] text-3xl font-black tracking-[-0.04em] leading-none">
        You {playerCount} : PC {pcCount}
      </h3>
    </div>
  );
}

export function Header({ setPage }) {
  return (
    <div className="flex w-full p-10 h-16 justify-between ">
      <div className="flex">
        <AppTitle />
      </div>
      <div className="flex justify-center">
        <Info roundCount={7} playerCount={3} pcCount={4} />
      </div>
      <div className="flex justify-end">
        <Navigation setPage={setPage} />
      </div>
    </div>
  );
}
