import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex pt-6 items-center justify-center bg-black">
      <SignUp />
    </div>
  );
}