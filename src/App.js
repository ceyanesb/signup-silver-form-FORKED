import { useState } from "react";

// Email check without regex: must contain "@" and domain must contain "."
const isValidEmail = (email) => {
  const atIndex = email.indexOf("@");
  if (atIndex <= 0) return false; // Must have "@" and at least 1 character before it

  const domain = email.slice(atIndex + 1);
  const dotIndex = domain.indexOf(".");

  // Domain must have "." after @ with characters before and after the dot
  return dotIndex > 0 && dotIndex < domain.length - 1;
};

// Password check without regex: 8+ chars, >= 1 number, >= 1 special character
const isStrongPassword = (password) => {
  if (password.length < 8) return false;

  const chars = password.split("");

  // Check for at least one numeric digit
  const hasNumber = chars.some((char) => char >= "0" && char <= "9");

  // Check for at least one special character (neither letter nor digit)
  const hasSpecialChar = chars.some((char) => {
    const isLetter =
      (char >= "a" && char <= "z") || (char >= "A" && char <= "Z");
    const isDigit = char >= "0" && char <= "9";
    return !isLetter && !isDigit;
  });

  return hasNumber && hasSpecialChar;
};

const inputStyle = {
  padding: "8px 12px",
  fontSize: "14px",
  border: "1px solid #ccc",
  borderRadius: "4px",
  marginTop: "4px",
};

function API(data) {
  return new Promise((res) => {
    const isRepeated = data.email === "repeated@gmail.com";
    setTimeout(
      () =>
        res({
          status: isRepeated ? "ERROR" : "OK",
        }),
      1000
    );
  });
}

export default function App() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    const newErrors = {};
    if (!isValidEmail(formData.email)) {
      newErrors.email = "Invalid email format (must include '@' and '.')";
    }
    if (!isStrongPassword(formData.password)) {
      newErrors.password =
        "Must be 8+ chars with at least 1 number & 1 special character";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    const response = await API(formData);
    setLoading(false);

    if (response.status === "OK") {
      setStatus("Signup successful!");
      setFormData({ email: "", password: "" });
    } else {
      setStatus("Error: Email already registered.");
    }
  };

  return (
    <div
      style={{
        maxWidth: "320px",
        margin: "40px auto",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Signup Form</h1>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="text"
            placeholder="email"
            style={inputStyle}
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && (
            <span style={{ color: "red", fontSize: "12px", marginTop: "2px" }}>
              {errors.email}
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="password"
            style={inputStyle}
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <span style={{ color: "red", fontSize: "12px", marginTop: "2px" }}>
              {errors.password}
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{ padding: "10px", marginTop: "8px", cursor: "pointer" }}
        >
          {loading ? "Submitting..." : "Sign Up"}
        </button>
      </form>

      {status && (
        <p style={{ marginTop: "16px", fontWeight: "bold" }}>{status}</p>
      )}
    </div>
  );
}
