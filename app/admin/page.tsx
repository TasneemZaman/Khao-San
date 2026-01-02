"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import MenuItemsManager from "@/src/components/admin/MenuItemsManager";
import LocationsManager from "@/src/components/admin/LocationsManager";
import AdminAuth from "@/src/components/admin/AdminAuth";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebase";
import { LogOut } from "lucide-react";
import { signOut } from "firebase/auth";

export default function AdminPage() {
  // TEMPORARY: Set to true to bypass authentication for testing
  const DEMO_MODE = true;
  
  const [user, loading] = useAuthState(auth);
  const [demoLoggedIn, setDemoLoggedIn] = useState(false);

  const handleLogout = async () => {
    try {
      if (DEMO_MODE) {
        setDemoLoggedIn(false);
      } else {
        await signOut(auth);
      }
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (loading && !DEMO_MODE) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user && !DEMO_MODE) {
    return <AdminAuth />;
  }
  
  if (DEMO_MODE && !demoLoggedIn) {
    return <AdminAuth onDemoLogin={() => setDemoLoggedIn(true)} demoMode={DEMO_MODE} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-headline text-primary">Khao San Admin</h1>
            <p className="text-sm text-muted-foreground">Manage your restaurant content</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline">
              {DEMO_MODE ? "demo@khaosan.com" : user?.email}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Admin Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="menu" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="menu">Menu Items</TabsTrigger>
            <TabsTrigger value="locations">Locations</TabsTrigger>
          </TabsList>

          <TabsContent value="menu" className="mt-0">
            <MenuItemsManager />
          </TabsContent>

          <TabsContent value="locations" className="mt-0">
            <LocationsManager />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
