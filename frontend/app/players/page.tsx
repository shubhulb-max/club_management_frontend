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
import { PlayerForm } from "@/components/forms/player-form";
import { Player } from "@/lib/types";
import { useCrud } from "@/hooks/use-crud";

const initialPlayers: Player[] = [
  { id: 1, name: "John Doe", position: "Forward", age: 25 },
  { id: 2, name: "Jane Smith", position: "Midfielder", age: 23 },
  { id: 3, name: "Peter Jones", position: "Defender", age: 28 },
];

export default function PlayersPage() {
  const {
    items: players,
    isAddDialogOpen,
    setIsAddDialogOpen,
    isEditDialogOpen,
    setIsEditDialogOpen,
    currentItem: currentPlayer,
    setCurrentItem: setCurrentPlayer,
    newItem: newPlayer,
    setNewItem: setNewPlayer,
    handleAddItem: handleAddPlayer,
    handleDeleteItem: handleDeletePlayer,
    handleEditItem: handleEditPlayer,
    handleUpdateItem: handleUpdatePlayer,
  } = useCrud<Player>(initialPlayers);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Players</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Player</Button>
          </DialogTrigger>
          <PlayerForm
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            player={newPlayer}
            onPlayerChange={setNewPlayer}
            onSubmit={handleAddPlayer}
            title="Add Player"
            description="Add a new player to your team. Click save when you're done."
          />
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {players.map((player) => (
            <TableRow key={player.id}>
              <TableCell>{player.name}</TableCell>
              <TableCell>{player.position}</TableCell>
              <TableCell>{player.age}</TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  className="mr-2"
                  onClick={() => handleEditPlayer(player)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeletePlayer(player.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Edit Player Dialog */}
      <PlayerForm
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        player={currentPlayer}
        onPlayerChange={setCurrentPlayer}
        onSubmit={handleUpdatePlayer}
        title="Edit Player"
        description="Update the player's information. Click save when you're done."
      />
    </div>
  );
}
