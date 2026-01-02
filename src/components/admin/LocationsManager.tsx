"use client";

import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, MapPin } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/src/components/ui/dialog";
import { Alert, AlertDescription } from "@/src/components/ui/alert";
import {
  addLocation,
  updateLocation,
  deleteLocation,
  getLocations,
  Location,
} from "@/lib/firestore";
import Image from "next/image";

export default function LocationsManager() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const [formData, setFormData] = useState<Partial<Location>>({
    name: "",
    address: ["", "", ""],
    phone: "",
    hours: "",
    mapUrl: "",
    imageUrl: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    try {
      setLoading(true);
      const data = await getLocations();
      setLocations(data);
    } catch (err) {
      console.error("Error loading locations:", err);
      setError("Failed to load locations");
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddressChange = (index: number, value: string) => {
    const newAddress = [...(formData.address || ["", "", ""])];
    newAddress[index] = value;
    setFormData({ ...formData, address: newAddress });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (editingLocation) {
        await updateLocation(editingLocation.id!, formData, imageFile);
      } else {
        await addLocation(formData as Location, imageFile);
      }
      await loadLocations();
      handleCloseDialog();
    } catch (err) {
      console.error("Error saving location:", err);
      setError("Failed to save location");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (location: Location) => {
    setEditingLocation(location);
    setFormData(location);
    setImagePreview(location.imageUrl || "");
    setDialogOpen(true);
  };

  const handleDelete = async (location: Location) => {
    if (!confirm(`Are you sure you want to delete "${location.name}" location?`))
      return;

    try {
      await deleteLocation(location.id!, location.imageUrl);
      await loadLocations();
    } catch (err) {
      console.error("Error deleting location:", err);
      setError("Failed to delete location");
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingLocation(null);
    setFormData({
      name: "",
      address: ["", "", ""],
      phone: "",
      hours: "",
      mapUrl: "",
      imageUrl: "",
    });
    setImageFile(null);
    setImagePreview("");
    setError("");
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Loading locations...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-headline text-foreground">Locations</h2>
          <p className="text-sm text-muted-foreground">
            Manage your restaurant branches
          </p>
        </div>
        <Button onClick={() => setDialogOpen(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Location
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {locations.map((location) => (
          <div
            key={location.id}
            className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            {location.imageUrl && (
              <div className="relative h-48 bg-muted">
                <Image
                  src={location.imageUrl}
                  alt={location.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-body font-bold text-xl mb-1">
                    {location.name}
                  </h3>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <div>
                      {location.address.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm">
                <div>
                  <span className="font-semibold">Hours:</span> {location.hours}
                </div>
                <div>
                  <span className="font-semibold">Phone:</span> {location.phone}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(location)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleDelete(location)}
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {locations.length === 0 && (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground mb-4">No locations yet</p>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Your First Location
          </Button>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingLocation ? "Edit Location" : "Add Location"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Location Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
                placeholder="Dhanmondi"
              />
            </div>

            <div className="space-y-2">
              <Label>Address *</Label>
              <Input
                value={formData.address?.[0] || ""}
                onChange={(e) => handleAddressChange(0, e.target.value)}
                required
                placeholder="Level 5, Ahmad & Kazi Tower"
              />
              <Input
                value={formData.address?.[1] || ""}
                onChange={(e) => handleAddressChange(1, e.target.value)}
                required
                placeholder="House 35, Dhanmondi 2"
              />
              <Input
                value={formData.address?.[2] || ""}
                onChange={(e) => handleAddressChange(2, e.target.value)}
                required
                placeholder="Dhaka 1209"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                  placeholder="+880 1XXX-XXXXXX"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="hours">Hours *</Label>
                <Input
                  id="hours"
                  value={formData.hours}
                  onChange={(e) =>
                    setFormData({ ...formData, hours: e.target.value })
                  }
                  required
                  placeholder="11 AM – 11 PM"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="mapUrl">Google Maps Embed URL *</Label>
              <Textarea
                id="mapUrl"
                value={formData.mapUrl}
                onChange={(e) =>
                  setFormData({ ...formData, mapUrl: e.target.value })
                }
                required
                placeholder="https://www.google.com/maps/embed?pb=..."
                rows={2}
              />
              <p className="text-xs text-muted-foreground">
                Get this from Google Maps → Share → Embed a map
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Location Image (Optional)</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              {imagePreview && (
                <div className="relative w-full h-48 mt-2 rounded-md overflow-hidden">
                  <Image
                    src={imagePreview}
                    alt="Preview"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseDialog}
                disabled={submitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting}>
                {submitting
                  ? "Saving..."
                  : editingLocation
                  ? "Update Location"
                  : "Add Location"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
