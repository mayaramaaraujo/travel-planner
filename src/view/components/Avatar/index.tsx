interface AvatarProps {
  initials: string;
}

export function Avatar({ initials }: AvatarProps) {
  return (
    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary-100 text-primary">
      <p>{initials}</p>
    </div>
  );
}
