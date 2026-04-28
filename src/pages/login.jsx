import { LoginForm } from "../components/auth/LoginForm";

export function Login({ onSuccess }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: "url('/Background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "none",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "relative",
          backgroundColor: "#ffffff",
          opacity: 0.8,
          padding: "40px 20px",
          boxShadow: "inset 0 0 8px 2px #E0EDFF",
          width: "450px",
          height: "380px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <img
          src="/logoTC.png"
          alt="TCEPR"
          style={{ width: "288px", height: "91px" , marginBottom: "28px" }}
        />
        <LoginForm onSuccess={onSuccess} />
      </div>
    </div>
  );
}
