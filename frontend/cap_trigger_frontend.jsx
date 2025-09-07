import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function TriggerForm() {
  const [groups, setGroups] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [form, setForm] = useState({
    severity: "Moderate",
    group: "",
    playlist: "",
    headline: "",
    description: "",
  });

  useEffect(() => {
    fetch("http://localhost:3100/api/groups")
      .then((res) => res.json())
      .then(setGroups);
    fetch("http://localhost:3100/api/playlists")
      .then((res) => res.json())
      .then(setPlaylists);
  }, []);

  const handleSubmit = async () => {
    const res = await fetch("http://localhost:3100/api/trigger", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert("Trigger sent: " + JSON.stringify(data));
  };

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-xl p-6 shadow-xl">
        <CardContent>
          <h1 className="text-2xl font-bold mb-4">CAP Alert Trigger</h1>
          <div className="grid gap-4">
            <div>
              <Label>Severity</Label>
              <Select onValueChange={(val) => setForm({ ...form, severity: val })} defaultValue={form.severity}>
                <SelectTrigger><SelectValue placeholder="Select severity" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Severe">Severe</SelectItem>
                  <SelectItem value="Moderate">Moderate</SelectItem>
                  <SelectItem value="Extreme">Extreme</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Zone / Group</Label>
              <Select onValueChange={(val) => setForm({ ...form, group: val })}>
                <SelectTrigger><SelectValue placeholder="Select zone" /></SelectTrigger>
                <SelectContent>
                  {groups.map((g) => <SelectItem key={g._id} value={g.name}>{g.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Playlist</Label>
              <Select onValueChange={(val) => setForm({ ...form, playlist: val })}>
                <SelectTrigger><SelectValue placeholder="Select playlist" /></SelectTrigger>
                <SelectContent>
                  {playlists.map((p) => <SelectItem key={p._id} value={p.name}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Headline</Label>
              <Input value={form.headline} onChange={(e) => setForm({ ...form, headline: e.target.value })} />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>

            <Button onClick={handleSubmit} className="mt-4">Trigger Alert</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
