import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function FeedbackForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedData(form);
    setForm({ name: "", email: "", feedback: "" });
  }

  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Feedback Form</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <Input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <Textarea
            placeholder="Your feedback"
            value={form.feedback}
            onChange={(e) =>
              setForm({ ...form, feedback: e.target.value })
            }
          />

          <Button type="submit">Submit</Button>
        </form>

        {submittedData && (
          <div className="mt-4 text-sm">
            <p><b>Name:</b> {submittedData.name}</p>
            <p><b>Email:</b> {submittedData.email}</p>
            <p><b>Feedback:</b> {submittedData.feedback}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

