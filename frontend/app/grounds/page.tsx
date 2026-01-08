"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DialogTrigger, Dialog } from "@/components/ui/dialog";
import { GroundForm } from "@/components/forms/ground-form";
import { Ground } from "@/lib/types";
import { useCrud } from "@/hooks/use-crud";

const initialGrounds: Ground[] = [
  {
    id: 1,
    name: "Main Stadium",
    location: "City Center",
    capacity: 50000,
  },
  {
    id: 2,
    name: "Training Field",
    location: "Club Complex",
    capacity: 1000,
  },
];

export default function GroundsPage() {
  const {
    items: grounds,
    isAddDialogOpen,
    setIsAddDialogOpen,
    isEditDialogOpen,
    setIsEditDialogOpen,
    currentItem: currentGround,
    setCurrentItem: setCurrentGround,
    newItem: newGround,
    setNewItem: setNewGround,
    handleAddItem: handleAddGround,
    handleDeleteItem: handleDeleteGround,
    handleEditItem: handleEditGround,
    handleUpdateItem: handleUpdateGround,
  } = useCrud<Ground>(initialGrounds);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Grounds</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Ground</Button>
          </DialogTrigger>
          <GroundForm
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            ground={newGround}
            onGroundChange={setNewGround}
            onSubmit={handleAddGround}
            title="Add Ground"
            description="Add a new ground to your list. Click save when you're done."
          />
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Capacity</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {grounds.map((ground) => (
            <TableRow key={ground.id}>
              <TableCell>{ground.name}</TableCell>
              <TableCell>{ground.location}</TableCell>
              <TableCell>{ground.capacity}</TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  className="mr-2"
                  onClick={() => handleEditGround(ground)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteGround(ground.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Edit Ground Dialog */}
      <GroundForm
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        ground={currentGround}
        onGroundChange={setCurrentGround}
        onSubmit={handleUpdateGround}
        title="Edit Ground"
        description="Update the ground's information. Click save when you're done."
      />
    </div>
  );
}
