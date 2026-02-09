"use client";

import { Card, CardContent } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SignupTokensCardProps {
  defaultTokens: number | "";
  onChange: (value: number | "") => void;
}

export default function SignupTokensCard({ defaultTokens, onChange }: Readonly<SignupTokensCardProps>) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) {
      onChange(val === "" ? "" : Number(val));
    }
  };

  return (
    <Card className="mt-6">
      <CardHeaderComponent title="Signup Tokens" description="" />
      <CardContent>
        <Label htmlFor="defaultTokens">Set default tokens</Label>
        <Input
          id="defaultTokens"
          type="text"
          placeholder="Enter default tokens"
          value={defaultTokens}
          onChange={handleChange}
        />
        <p className="text-muted-foreground text-sm">
          These bonus tokens will be credited to the student's wallet when a new user is registered.
        </p>
      </CardContent>
    </Card>
  );
}
