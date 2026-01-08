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
import { TournamentForm } from "@/components/forms/tournament-form";
import { Tournament } from "@/lib/types";
import { useCrud } from "@/hooks/use-crud";

const initialTournaments: Tournament[] = [
  {
    id: 1,
    name: "Summer League",
    startDate: "2024-06-01",
    endDate: "2024-08-31",
    status: "Completed",
  },
  {
    id: 2,
    name: "Fall Championship",
    startDate: "2024-09-15",
    endDate: "2024-11-15",
    status: "Upcoming",
  },
];

export default function TournamentsPage() {
  const {
    items: tournaments,
    isAddDialogOpen,
    setIsAddDialogOpen,
    isEditDialogOpen,
    setIsEditDialogOpen,
    currentItem: currentTournament,
    setCurrentItem: setCurrentTournament,
    newItem: newTournament,
    setNewItem: setNewTournament,
    handleAddItem: handleAddTournament,
    handleDeleteItem: handleDeleteTournament,
    handleEditItem: handleEditTournament,
    handleUpdateItem: handleUpdateTournament,
  } = useCrud<Tournament>(initialTournaments);

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Tournaments</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Tournament</Button>
          </DialogTrigger>
          <TournamentForm
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            tournament={newTournament}
            onTournamentChange={setNewTournament}
            onSubmit={handleAddTournament}
            title="Add Tournament"
            description="Add a new tournament to your schedule. Click save when you're done."
          />
        </Dialog>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Start Date</TableHead>
            <TableHead>End Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tournaments.map((tournament) => (
            <TableRow key={tournament.id}>
              <TableCell>{tournament.name}</TableCell>
              <TableCell>{tournament.startDate}</TableCell>
              <TableCell>{tournament.endDate}</TableCell>
              <TableCell>{tournament.status}</TableCell>
              <TableCell>
                <Button
                  variant="outline"
                  size="sm"
                  className="mr-2"
                  onClick={() => handleEditTournament(tournament)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteTournament(tournament.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Edit Tournament Dialog */}
      <TournamentForm
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        tournament={currentTournament}
        onTournamentChange={setCurrentTournament}
        onSubmit={handleUpdateTournament}
        title="Edit Tournament"
        description="Update the tournament's information. Click save when you're done."
      />
    </div>
  );
}
