const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export interface AuthResult {
  success: boolean;
  message: string;
  page?: number;
}

export const checkCredentials = async (
  email: string,
  password: string
): Promise<AuthResult> => {
  try {
    if (!SUPABASE_ANON_KEY) {
      console.error("Missing Supabase API key");
      return {
        success: false,
        message: "Configuration error",
      };
    }

    // First, check if email exists
    const emailCheckRes = await fetch(
      `${SUPABASE_URL}/profiles?email=eq.${encodeURIComponent(email)}&select=*`,
      {
        method: "GET",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
        },
      }
    );

    if (!emailCheckRes.ok) {
      throw new Error(`HTTP error! status: ${emailCheckRes.status}`);
    }

    const emailData = await emailCheckRes.json();

    if (emailData && Array.isArray(emailData) && emailData.length > 0) {
      // Email exists, check if password matches
      const user = emailData[0];
      if (user.password === password) {
        return {
          success: true,
          message: "Successfully authenticated",
          page: user.page,
        };
      } else {
        return {
          success: false,
          message: "Incorrect password",
        };
      }
    } else {
      // Email doesn't exist, add email and password to database
      const addUserRes = await fetch(`${SUPABASE_URL}/profiles`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
          created_at: new Date().toISOString(),
        }),
      });

      if (!addUserRes.ok) {
        throw new Error(`HTTP error! status: ${addUserRes.status}`);
      }

      return {
        success: true,
        message: "Account created successfully",
        page: 1,
      };
    }
  } catch (error) {
    console.error("Error checking credentials:", error);
    return {
      success: false,
      message: "An error occurred during authentication",
    };
  }
};
