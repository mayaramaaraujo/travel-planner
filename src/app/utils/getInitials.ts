export function getInitials(fullName: string) {
  const names = fullName.trim().split(" ").filter(Boolean);
  if (names.length === 0) return "";
  const first = names[0][0];
  const last = names[names.length - 1][0];
  return (first + last).toUpperCase();
}
