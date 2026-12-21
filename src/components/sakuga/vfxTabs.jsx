export function SakugaTabs({ setPage }) {
  const handleClick = (e) => {
    const path = e.nativeEvent.composedPath();
    const button = path.find(
      (el) =>
        el instanceof HTMLElement &&
        el.tagName === "BUTTON" &&
        el.getAttribute("role") === "tab",
    );
    if (button) setPage(button.getAttribute("data-value"));
  };

  return (
    <sakuga-tabs onClick={handleClick}>
      <option data-page="arena">Arena</option>
      <option data-page="settings">Settings</option>
    </sakuga-tabs>
  );
}
