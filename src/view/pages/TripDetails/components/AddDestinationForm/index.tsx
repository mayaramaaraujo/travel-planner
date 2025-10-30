import { Controller } from "react-hook-form";
import { Button } from "../../../../components/Button";
import { DateInput } from "../../../../components/DateInput";
import { Input } from "../../../../components/Input";
import { Modal } from "../../../../components/Modal";
import { TextArea } from "../../../../components/TextArea";
import { useAddDestinationController } from "./useAddDestinationController";

export function AddDestinationForm() {
  const {
    control,
    errors,
    handleSubmit,
    register,
    isDestinationModalOpen,
    openDestinationModal,
    closeDestinationModal,
    disabledDates,
  } = useAddDestinationController();

  return (
    <Modal
      title="Add New Destination"
      buttonLabel={"Add Destination"}
      open={isDestinationModalOpen}
      onClose={closeDestinationModal}
    >
      <div className="w-full">
        <div className="mb-4">
          <p className="text-muted-foreground">Add a new destination to your trip.</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...register("city")} placeholder="City" error={errors.city?.message} />

            <Input {...register("country")} placeholder="Country" error={errors.country?.message} />

            <Controller
              name="startDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput
                  name={field.name}
                  placeholder="Start Date"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                  disabledDates={disabledDates}
                />
              )}
            />

            <Controller
              name="endDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput
                  name={field.name}
                  placeholder="End date"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                  disabledDates={disabledDates}
                />
              )}
            />
          </div>

          <TextArea {...register("notes")} placeholder="Notes" error={errors.notes?.message} />

          <div className="flex gap-4">
            <Button variant="ghost" type="button" onClick={openDestinationModal}>
              Cancel
            </Button>
            <Button variant="accent" type="submit">
              Add Destination
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
