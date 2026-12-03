import { useSavings, useDeleteSavings } from "../hooks/useSavings";
import { useSavingsModals } from "../components/savings/useSavingsModals";

import SavingsHeader from "../components/savings/SavingsHeader";
import SavingsGrid from "../components/savings/SavingsGrid";
import SavingsModals from "../components/savings/SavingsModals";
import SavingsPredictions from "../components/ai/SavingsPredictions";

const Savings = () => {
  const { data: savings, isLoading } = useSavings();
  const { mutate: deleteSavings, isPending } = useDeleteSavings();

  const modals = useSavingsModals();

  return (
    <main className="savings-page">
      <SavingsHeader
        savingsLength={savings?.length || 0}
        onAdd={() => modals.setIsAddOpen(true)}
      />

      <SavingsPredictions />

      <SavingsGrid
        savings={savings}
        isLoading={isLoading}
        onEdit={(item) => {
          modals.setEditingSavings(item);
          modals.setIsEditOpen(true);
        }}
        onDelete={(item) => {
          modals.setDeletingSavings(item);
          modals.setIsDeleteOpen(true);
        }}
      />

      <SavingsModals
        {...modals}
        deleteSavings={deleteSavings}
        isPending={isPending}
      />
    </main>
  );
};

export default Savings;