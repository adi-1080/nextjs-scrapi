import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <div className="bg-white p-10 rounded-xl shadow-xl w-full max-w-lg text-center">
        <h1 className="text-4xl font-bold mb-6 text-black">
          SaralTech Todo
        </h1>
        
        <p className="text-lg text-gray-600 mb-10">
          The elegant, simple, and powerful way to organize your daily tasks. Stay focused and boost your productivity.
        </p>

        <div className="flex flex-col gap-4 items-center">
          <Link 
            href="/signup" 
            className="w-full max-w-xs bg-black text-white p-4 rounded text-lg font-semibold block text-center cursor-pointer"
          >
            Create Account
          </Link>
          
          <Link 
            href="/signin" 
            className="w-full max-w-xs border-2 border-black text-black p-4 rounded text-lg font-semibold block text-center cursor-pointer"
          >
            Already have an account
          </Link>
        </div>
      </div>
    </div>
  );
}