import Image from "next/image";

export function LoginForm() {



    
  return (
    <div className="flex flex-col gap-8 max-w-[800px] mx-auto">
      {/* Login Form Card */}

      <div className="bg-white rounded-lg overflow-hidden border border-gray-300">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Form Section */}

          <div className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              {/* Header */}

              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  Welcome back
                </h1>
                <p className="text-gray-700">Login to your Zealthy account</p>
              </div>

              {/* Form Fields */}
              <form className="space-y-4">
                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[15px] font-[500] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
                  />
                </div>

                {/* Password Field */}
                <div>
                  <label
                    htmlFor="password"
                    className="block text-[15px] font-[500] mb-2"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-black focus:border-black transition-colors"
                  />
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="w-full bg-black text-white py-3 px-2 mb-2 mt-10 rounded-md hover:bg-[#1a1a1a] focus:outline-none text-[14px] font-[500]"
                >
                  Login / Signup
                </button>
              </form>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative hidden md:block">
            <Image
              src="/assets/old.jpg"
              alt="Elderly people enjoying life"
              className="w-full h-full object-cover"
              width={500}
              height={500}
            />
          </div>
        </div>
      </div>

      {/* Terms and Privacy */}
      <div className="text-center text-xs text-gray-500">
        By clicking continue, you agree to our{" "}
        <a
          href="#"
          className="text-blue-600 hover:text-blue-500 underline underline-offset-4"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="#"
          className="text-blue-600 hover:text-blue-500 underline underline-offset-4"
        >
          Privacy Policy
        </a>
        .
      </div>
    </div>
  );
}
