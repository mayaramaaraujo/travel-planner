import { Controller } from "react-hook-form";
import { Button } from "../../../../components/Button";
import { Input } from "../../../../components/Input";
import { Modal } from "../../../../components/Modal";
import { Select } from "../../../../components/Select";
import { TextArea } from "../../../../components/TextArea";
import { useAddExpenseController } from "./useAddExpenseController";

export function AddExpenseForm() {
  const {
    isExpenseModalOpen,
    onCloseExpenseModal,
    handleSubmit,
    register,
    errors,
    control,
    currencies,
    itinerary,
  } = useAddExpenseController();

  return (
    <Modal title="Add New Expense" open={isExpenseModalOpen} onClose={onCloseExpenseModal}>
      <div className="w-full">
        <div className="mb-4">
          <p className="text-muted-foreground">
            Add a expense to <strong>{itinerary?.title}</strong>.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              {...register("amount", { valueAsNumber: true })}
              placeholder="Amount"
              type="number"
              error={errors.amount?.message}
            />

            <Controller
              name="currency"
              control={control}
              render={({ field, fieldState }) => (
                <Select
                  name={field.name}
                  placeholder="Currency"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                  options={currencies.map((currency) => {
                    return {
                      label: currency.code,
                      value: currency.code,
                    };
                  })}
                />
              )}
            />
          </div>

          <TextArea
            {...register("description")}
            placeholder="Details"
            error={errors.description?.message}
          />

          <div className="flex gap-4">
            <Button variant="ghost" type="button" onClick={onCloseExpenseModal}>
              Cancel
            </Button>
            <Button variant="accent">Add Expense</Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
