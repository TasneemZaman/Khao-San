"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/src/components/Navbar";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { Calendar, Clock, Users, Phone, Mail, User, MessageSquare, CheckCircle } from "lucide-react";

export default function Reservation() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    occasion: "",
    specialRequests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log("Reservation submitted:", formData);
    setIsSubmitted(true);
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const timeSlots = [
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
    "2:00 PM", "2:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM",
    "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
  ];

  const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

  const occasions = [
    "None",
    "Birthday",
    "Anniversary",
    "Date Night",
    "Business Dinner",
    "Family Gathering",
    "Special Celebration",
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-32 pb-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="max-w-md mx-auto text-center"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">
                Reservation Confirmed!
              </h1>
              <p className="font-body text-muted-foreground mb-8">
                Thank you for your reservation, {formData.name}. We've sent a confirmation to {formData.email}. We look forward to seeing you!
              </p>
              <div className="bg-muted rounded-2xl p-6 text-left mb-8">
                <h3 className="font-headline text-lg font-semibold mb-4 text-foreground">Reservation Details</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date:</span>
                    <span className="text-foreground font-medium">{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time:</span>
                    <span className="text-foreground font-medium">{formData.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Guests:</span>
                    <span className="text-foreground font-medium">{formData.guests}</span>
                  </div>
                  {formData.occasion && formData.occasion !== "None" && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Occasion:</span>
                      <span className="text-foreground font-medium">{formData.occasion}</span>
                    </div>
                  )}
                </div>
              </div>
              <Button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    date: "",
                    time: "",
                    guests: "",
                    occasion: "",
                    specialRequests: "",
                  });
                }}
                variant="outline"
              >
                Make Another Reservation
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-foreground mb-4 uppercase tracking-tight">
              Reserve a Table
            </h1>
            <p className="font-body text-muted-foreground text-lg max-w-xl mx-auto">
              Join us for an unforgettable Thai dining experience. Book your table now and let us take care of the rest.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div className="bg-muted/50 rounded-2xl p-6 md:p-8">
                <h2 className="font-headline text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Personal Information
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-body text-sm">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-body text-sm flex items-center gap-2">
                      <Phone className="w-4 h-4" /> Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+880 1234 567890"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      required
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="email" className="font-body text-sm flex items-center gap-2">
                      <Mail className="w-4 h-4" /> Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      required
                      className="bg-background"
                    />
                  </div>
                </div>
              </div>

              {/* Reservation Details */}
              <div className="bg-muted/50 rounded-2xl p-6 md:p-8">
                <h2 className="font-headline text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Reservation Details
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="font-body text-sm">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      required
                      min={new Date().toISOString().split("T")[0]}
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="font-body text-sm flex items-center gap-2">
                      <Clock className="w-4 h-4" /> Time *
                    </Label>
                    <Select
                      value={formData.time}
                      onValueChange={(value) => handleChange("time", value)}
                      required
                    >
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="guests" className="font-body text-sm flex items-center gap-2">
                      <Users className="w-4 h-4" /> Number of Guests *
                    </Label>
                    <Select
                      value={formData.guests}
                      onValueChange={(value) => handleChange("guests", value)}
                      required
                    >
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select guests" />
                      </SelectTrigger>
                      <SelectContent>
                        {guestOptions.map((num) => (
                          <SelectItem key={num} value={num}>
                            {num} {num === "1" ? "Guest" : "Guests"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="occasion" className="font-body text-sm">Occasion</Label>
                    <Select
                      value={formData.occasion}
                      onValueChange={(value) => handleChange("occasion", value)}
                    >
                      <SelectTrigger className="bg-background">
                        <SelectValue placeholder="Select occasion (optional)" />
                      </SelectTrigger>
                      <SelectContent>
                        {occasions.map((occasion) => (
                          <SelectItem key={occasion} value={occasion}>
                            {occasion}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div className="bg-muted/50 rounded-2xl p-6 md:p-8">
                <h2 className="font-headline text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  Special Requests
                </h2>
                <div className="space-y-2">
                  <Label htmlFor="specialRequests" className="font-body text-sm">
                    Any dietary requirements or special requests?
                  </Label>
                  <textarea
                    id="specialRequests"
                    placeholder="E.g., vegetarian options, allergies, high chair needed, etc."
                    value={formData.specialRequests}
                    onChange={(e) => handleChange("specialRequests", e.target.value)}
                    className="w-full min-h-[120px] px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 font-body text-sm resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg font-semibold"
                >
                  Confirm Reservation
                </Button>
                <p className="font-body text-sm text-muted-foreground mt-4">
                  We'll send a confirmation to your email within 24 hours
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div>
              <h3 className="font-headline text-lg font-semibold text-foreground mb-2">Opening Hours</h3>
              <p className="font-body text-muted-foreground text-sm">
                Mon - Thu: 11AM - 10PM<br />
                Fri - Sun: 11AM - 11PM
              </p>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold text-foreground mb-2">Contact Us</h3>
              <p className="font-body text-muted-foreground text-sm">
                +880 1234 567890<br />
                info@khaosan.com
              </p>
            </div>
            <div>
              <h3 className="font-headline text-lg font-semibold text-foreground mb-2">Large Parties</h3>
              <p className="font-body text-muted-foreground text-sm">
                For groups of 10+, please<br />
                call us directly
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
