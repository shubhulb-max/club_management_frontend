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
import { MatchForm } from "@/components/forms/match-form";
import { Match } from "@/lib/types";
import { useCrud } from "@/hooks/use-crud";

const initialMatches: Match[] = [
  { id: 1, opponent: "Team A", date: "2024-08-15", result: "Win" },
  { id: 2, opponent: "Team B", date: "2024-08-22", result: "Loss" },
  { id: 3, opponent: "Team C", date: "2024-08-29", result: "Draw" },
];

export default function MatchesPage() {
  const {
    items: matches,
    isAddDialogOpen,
    setIsAddDialogOpen,
    isEditDialogOpen,
    setIsEditDialogOpen,
    currentItem: currentMatch,
    setCurrentItem: setCurrentMatch,
    newItem: newMatch,
    setNewItem: setNewMatch,
    handleAddItem: handleAddMatch,
    handleDeleteItem: handleDeleteMatch,
    handleEditItem: handleEditMatch,
    handleUpdateItem: handleUpdateMatch,
  } = useCrud<Match>(initialMatches);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Matches</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Match</Button>
          </DialogTrigger>
          <MatchForm
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            match={newMatch}
            onMatchChange={setNewMatch}
            onSubmit={handleAddMatch}
            title="Add Match"
            description="Add a new match to your schedule. Click save when you're done."
          />
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Opponent</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Result</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {matches.map((match) => (
            <TableRow key={match.id}>
              <TableCell>{match.opponent}</TableCell>
              <TableCell>{match.date}</TableCell>
              <TableCell>{match.result}</TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  className="mr-2"
                  onClick={() => handleEditMatch(match)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteMatch(match.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Edit Match Dialog */}
      <MatchForm
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        match={currentMatch}
        onMatchChange={setCurrentMatch}
        onSubmit={handleUpdateMatch}
        title="Edit Match"
        description="Update the match's information. Click save when you're done."
      />
    </div>
  );
}
