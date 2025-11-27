import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const ok = await login(email.trim(), password);
    if (ok) navigate("/");
    else setError("Invalid email or password");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="max-w-md w-full bg-card border border-border rounded-lg p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-2">{"Login"}</h2>
        <p className="text-sm text-muted-foreground mb-4">Sign in to access protected features like submissions and messaging.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Email</Label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@domain.com" />
          </div>

          <div>
            <Label>Password</Label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>

          {error && <div className="text-sm text-red-500">{error}</div>}

          <div className="flex items-center justify-between gap-4">
            <Button type="submit" className="flex-1">Login</Button>
            <Link to="/signup" className="text-sm text-primary">Create account</Link>
          </div>
        </form>

        <div className="mt-4 text-center text-sm text-muted-foreground">
          Or try a demo account: <strong>demo@demo.test</strong> / <strong>password</strong>
        </div>
      </div>
    </div>
  );
};

export default Login;
