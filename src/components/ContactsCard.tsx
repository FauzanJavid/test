"use client";

import { useState } from "react";
import { Users, Plus, Search, Filter, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useContacts, useDeleteContact } from "@/hooks/useContacts";
import ContactForm from "@/components/forms/ContactForm";
import { Skeleton } from "@/components/ui/skeleton";

export default function ContactsCard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<any>(null);

  const { data: contactsData, isLoading, error } = useContacts({
    search: searchTerm,
    limit: 5,
  });

  const deleteContactMutation = useDeleteContact();

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this contact?")) {
      await deleteContactMutation.mutateAsync(id);
    }
  };

  const contacts = contactsData?.data || [];
  return (
    <div className="bg-primary-white rounded-[46px] p-6 h-[600px] w-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-info-10 rounded-full flex items-center justify-center">
            <Users className="w-6 h-6 text-info-500" />
          </div>
          <h3 className="text-primary-black text-2xl font-medium leading-none">Contacts</h3>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary-green hover:bg-primary-green/90 text-white rounded-full px-6 py-3 flex items-center">
              <Plus className="w-4 h-4 mr-2" />
              Add Contact
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Contact</DialogTitle>
            </DialogHeader>
            <ContactForm
              onSuccess={() => {
                setIsAddDialogOpen(false);
              }}
              onCancel={() => setIsAddDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <div className="flex space-x-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-grey w-4 h-4" />
          <Input 
            placeholder="Search contacts..." 
            className="pl-10 bg-primary-bg border-0 rounded-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Button variant="outline" className="rounded-full px-4">
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Contacts List */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {isLoading ? (
          // Loading skeleton
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-primary-bg rounded-2xl p-4">
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/4 mb-3" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>
          ))
        ) : error ? (
          <div className="text-center py-8 text-red-600">
            Failed to load contacts. Please try again.
          </div>
        ) : contacts.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No contacts found. Add your first contact!
          </div>
        ) : (
          contacts.map((contact) => (
            <div key={contact.id} className="bg-primary-bg rounded-2xl p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-2">
                <div className="flex-1">
                  <h4 className="text-primary-black font-medium text-lg">{contact.name}</h4>
                  <Badge 
                    variant={contact.type === "CUSTOMER" ? "default" : "secondary"}
                    className={`mt-1 ${
                      contact.type === "CUSTOMER" 
                        ? "bg-success-10 text-success-700" 
                        : contact.type === "VENDOR"
                        ? "bg-warning-10 text-warning-600"
                        : "bg-info-10 text-info-700"
                    }`}
                  >
                    {contact.type}
                  </Badge>
                </div>
                <div className="flex space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingContact(contact)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(contact.id)}
                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-primary-grey">
                {contact.email && (
                  <div className="flex items-center space-x-2">
                    <span>📧</span>
                    <span>{contact.email}</span>
                  </div>
                )}
                {contact.phone && (
                  <div className="flex items-center space-x-2">
                    <span>📱</span>
                    <span>{contact.phone}</span>
                  </div>
                )}
                {contact.address && (
                  <div className="flex items-center space-x-2">
                    <span>📍</span>
                    <span>{contact.address}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Contact Dialog */}
      <Dialog open={!!editingContact} onOpenChange={() => setEditingContact(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Contact</DialogTitle>
          </DialogHeader>
          {editingContact && (
            <ContactForm
              initialData={editingContact}
              isEditing={true}
              onSuccess={() => {
                setEditingContact(null);
              }}
              onCancel={() => setEditingContact(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
