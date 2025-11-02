import { Controller } from "react-hook-form";
import { Button } from "../../../../components/Button";
import { Input } from "../../../../components/Input";
import { Modal } from "../../../../components/Modal";
import { Select } from "../../../../components/Select";
import { TextArea } from "../../../../components/TextArea";
import { useAddItineraryController } from "./useAddItineraryController";

export function AddItineraryForm() {
  const {
    isItineraryModalOpen,
    closeItineraryModal,
    register,
    handleSubmit,
    errors,
    control,
    categories,
  } = useAddItineraryController();

  return (
    <Modal title="Add New Itinerary" open={isItineraryModalOpen} onClose={closeItineraryModal}>
      <div className="w-full">
        <div className="mb-4">
          <p className="text-muted-foreground">Add a itinerary to your destination.</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input {...register("title")} placeholder="Title" error={errors.title?.message} />

            <Input
              {...register("startTime")}
              type="time"
              placeholder="Start time"
              error={errors.startTime?.message}
            />

            <Input
              {...register("endTime")}
              type="time"
              placeholder="End time"
              error={errors.endTime?.message}
            />

            <Controller
              name="itineraryCategoryId"
              control={control}
              render={({ field, fieldState }) => (
                <Select
                  name={field.name}
                  placeholder="Category"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                  options={categories.map((category) => {
                    return {
                      label: category.name,
                      value: category.id,
                    };
                  })}
                />
              )}
            />
          </div>

          <Input
            {...register("location")}
            placeholder="Location"
            error={errors.location?.message}
          />

          <TextArea {...register("notes")} placeholder="Notes" error={errors.notes?.message} />

          <div className="flex gap-4">
            <Button variant="ghost" type="button" onClick={closeItineraryModal}>
              Cancel
            </Button>
            <Button variant="accent">Add Itinerary</Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
