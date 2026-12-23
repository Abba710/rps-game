import { useEffect, useRef } from "react";

export function SakugaSortable({
  items = [],
  onContextMenu,
  onReorder,
  ...props
}) {
  const ref = useRef(null);
  const itemsRef = useRef(items);

  useEffect(() => {
    itemsRef.current = items;

    const element = ref.current;
    if (!element) return;

    element.items = items.map((item) => item.label);
    element.rebuildRows();
  }, [items]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleReorder = (event) => {
      const { from, to } = event.detail;

      const reordered = [...itemsRef.current];
      const [moved] = reordered.splice(from, 1);
      reordered.splice(to, 0, moved);

      itemsRef.current = reordered;
      onReorder?.(reordered);
    };

    element.addEventListener("reorder", handleReorder);

    return () => {
      element.removeEventListener("reorder", handleReorder);
    };
  }, [onReorder]);

  useEffect(() => {
    ref.current?.shadowRoot
      ?.querySelector(".foot")
      ?.style.setProperty("display", "none");
  }, []);

  return (
    <sakuga-sortable
      onContextMenu={(e) => {
        e.preventDefault();

        const target = e.nativeEvent.composedPath()[0];
        const index = e.nativeEvent
          .composedPath()
          .find((el) => el instanceof HTMLElement && el.hasAttribute("data-i"))
          ?.getAttribute("data-i");

        onContextMenu?.(e, Number(index));
      }}
      ref={ref}
      {...props}
    />
  );
}
