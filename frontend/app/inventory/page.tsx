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
import { InventoryForm } from "@/components/forms/inventory-form";
import { InventoryItem } from "@/lib/types";
import { useCrud } from "@/hooks/use-crud";

const initialInventory: InventoryItem[] = [
  { id: 1, name: "Soccer Ball", quantity: 10, status: "In Stock" },
  { id: 2, name: "Cones", quantity: 50, status: "In Stock" },
  { id: 3, name: "Jerseys", quantity: 20, status: "Low Stock" },
];

export default function InventoryPage() {
  const {
    items: inventory,
    isAddDialogOpen,
    setIsAddDialogOpen,
    isEditDialogOpen,
    setIsEditDialogOpen,
    currentItem,
    setCurrentItem,
    newItem,
    setNewItem,
    handleAddItem,
    handleDeleteItem,
    handleEditItem,
    handleUpdateItem,
  } = useCrud<InventoryItem>(initialInventory);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Item</Button>
          </DialogTrigger>
          <InventoryForm
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            item={newItem}
            onItemChange={setNewItem}
            onSubmit={handleAddItem}
            title="Add Item"
            description="Add a new item to your inventory. Click save when you're done."
          />
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inventory.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>{item.status}</TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  className="mr-2"
                  onClick={() => handleEditItem(item)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteItem(item.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Edit Item Dialog */}
      <InventoryForm
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        item={currentItem}
        onItemChange={setCurrentItem}
        onSubmit={handleUpdateItem}
        title="Edit Item"
        description="Update the item's information. Click save when you're done."
      />
    </div>
  );
}
