import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex pt-6 items-center mt-6 justify-center bg-black">
      <SignIn 
        appearance={{
          elements: {
            formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-white',
            card: 'bg-[#1a1a1a] border border-white/10',
            headerTitle: 'text-white',
            headerSubtitle: 'text-gray-400',
            socialButtonsBlockButton: 'bg-white text-black hover:bg-gray-200',
          }
        }}
      />
    </div>
  );
}