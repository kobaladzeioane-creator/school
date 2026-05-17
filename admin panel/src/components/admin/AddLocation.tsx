import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export interface TripLocationInput {
  name: string;
  destination: string;
  childrenCount: number;
  price: number;
  images: string[];
}

interface AddLocationProps {
  onLocationCreated: (item: TripLocationInput) => void;
}

const parseImageUrls = (value: string) =>
  value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

export async function saveNewLocation(payload: TripLocationInput) {
  const response = await fetch("http://localhost:5000/api/destinations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("ვერ მოხერხდა ლოკაციის დამატება");
  }
}

export function AddLocation({ onLocationCreated }: AddLocationProps) {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [childrenCount, setChildrenCount] = useState("");
  const [price, setPrice] = useState("");
  const [imageInput, setImageInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const resetForm = () => {
    setName("");
    setDestination("");
    setChildrenCount("");
    setPrice("");
    setImageInput("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedChildrenCount = Number(childrenCount);
    const parsedPrice = Number(price);
    const parsedImages = parseImageUrls(imageInput);

    if (!name.trim() || !destination.trim()) {
      toast({
        title: "შეავსე სავალდებულო ველები",
        description: "სახელი და მიმართულება აუცილებელია.",
        variant: "destructive",
      });
      return;
    }

    if (Number.isNaN(parsedChildrenCount) || parsedChildrenCount <= 0) {
      toast({
        title: "ბავშვების რაოდენობა არასწორია",
        description: "მიუთითე 1 ან მეტი.",
        variant: "destructive",
      });
      return;
    }

    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      toast({
        title: "ფასი არასწორია",
        description: "ფასი უნდა იყოს 0 ან მეტი.",
        variant: "destructive",
      });
      return;
    }

    const payload: TripLocationInput = {
      name: name.trim(),
      destination: destination.trim(),
      childrenCount: parsedChildrenCount,
      price: parsedPrice,
      images: parsedImages,
    };

    setIsSaving(true);
    try {
      await saveNewLocation(payload);
      onLocationCreated(payload);
      resetForm();
      toast({
        title: "დამატებულია",
        description: "ახალი ტური წარმატებით დაემატა.",
      });
    } catch {
      toast({
        title: "დაფიქსირდა შეცდომა",
        description: "სერვერთან დაკავშირება ვერ მოხერხდა.",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
      <h3 className="text-lg font-bold tracking-tight">ახალი ტურის დამატება</h3>
      <p className="mb-5 text-sm text-muted-foreground">დაამატე მიმართულება, ბავშვების რაოდენობა და ფოტოების ბმულები.</p>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="trip-name">ტურის სახელი</Label>
          <Input
            id="trip-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="მაგ. სვანეთის საგაზაფხულო ტური"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="trip-destination">სად მიდიან</Label>
          <Input
            id="trip-destination"
            value={destination}
            onChange={(event) => setDestination(event.target.value)}
            placeholder="მაგ. მესტია"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="children-count">ბავშვების რაოდენობა</Label>
          <Input
            id="children-count"
            type="number"
            min={1}
            value={childrenCount}
            onChange={(event) => setChildrenCount(event.target.value)}
            placeholder="მაგ. 32"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="trip-price">ფასი</Label>
          <Input
            id="trip-price"
            type="number"
            min={0}
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="მაგ. 120"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <Label htmlFor="trip-images">ფოტოების ბმულები (თითო ხაზი - ერთი ფოტო)</Label>
        <Textarea
          id="trip-images"
          value={imageInput}
          onChange={(event) => setImageInput(event.target.value)}
          placeholder={"https://site.com/photo-1.jpg\nhttps://site.com/photo-2.jpg"}
        />
      </div>

      <div className="mt-5 flex justify-end">
        <Button type="submit" className="bg-gradient-primary hover:opacity-90" disabled={isSaving}>
          {isSaving ? "ინახება..." : "ტურის დამატება"}
        </Button>
      </div>
    </form>
  );
}