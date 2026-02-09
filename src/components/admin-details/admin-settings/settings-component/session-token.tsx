"use client";

import { Card, CardContent } from "@/components/ui/card";
import CardHeaderComponent from "@/components/ui/header-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface SessionTokensCardProps {
  selectedDuration: string;
  sessionTokens: Record<string, number | "">;
  onDurationChange: (value: string) => void;
  onTokensChange: (value: number | "") => void;
}

export default function SessionTokensCard({
  selectedDuration,
  sessionTokens,
  onDurationChange,
  onTokensChange,
}: Readonly<SessionTokensCardProps>) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (/^\d*$/.test(val)) {
      onTokensChange(val === "" ? 0 : Number(val));
    }
  };

  return (
    <Card className="mt-6">
      <CardHeaderComponent
        title="Session Duration & Tokens"
        description="Select a session duration and set tokens for it."
      />
      <CardContent>
        <div className="flex w-full gap-4">
          <div className="flex flex-col flex-1">
            <Label className="pb-2">Session duration</Label>
            <Select value={selectedDuration} onValueChange={onDurationChange}>
              <SelectTrigger className="w-full">
                <SelectValue>
                  {selectedDuration} minutes - {sessionTokens[selectedDuration] || 0} tokens
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {["30", "60"].map((d) => (
                  <SelectItem key={d} value={d}>
                    {d} minutes
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col flex-1">
            <Label className="pb-2">Tokens for selected duration</Label>
            <Input
              type="text"
              placeholder="Enter tokens"
              value={sessionTokens[selectedDuration] || ""}
              onChange={handleChange}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
