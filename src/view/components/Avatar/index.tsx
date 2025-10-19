interface AvatarProps {
  userInitials: string;
  onClick(): void;
}

export function Avatar({ userInitials, onClick, ...props }: AvatarProps) {
  return (
    <div
      className="flex items-center justify-center h-10 w-10 rounded-full bg-primary-100 text-primary cursor-pointer hover:font-bold transition-all duration-300"
      onClick={onClick}
      {...props}
    >
      <p>{userInitials}</p>
    </div>
  );
}
