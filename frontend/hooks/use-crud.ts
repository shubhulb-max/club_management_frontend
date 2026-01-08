"use client";

import { useState } from "react";

interface Item {
  id: number;
}

export function useCrud<T extends Item>(initialItems: T[]) {
  const [items, setItems] = useState<T[]>(initialItems);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<T | null>(null);
  const [newItem, setNewItem] = useState<Partial<T>>({});

  const handleAddItem = () => {
    setItems([...items, { id: Date.now(), ...newItem } as T]);
    setNewItem({});
    setIsAddDialogOpen(false);
  };

  const handleDeleteItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleEditItem = (item: T) => {
    setCurrentItem(item);
    setIsEditDialogOpen(true);
  };

  const handleUpdateItem = () => {
    if (currentItem) {
      setItems(
        items.map((item) =>
          item.id === currentItem.id ? currentItem : item
        )
      );
      setCurrentItem(null);
      setIsEditDialogOpen(false);
    }
  };

  return {
    items,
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
  };
}
