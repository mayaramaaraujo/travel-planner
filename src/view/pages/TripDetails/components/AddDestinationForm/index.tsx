import { Controller } from "react-hook-form";
import { Button } from "../../../../components/Button";
import { ComboBox } from "../../../../components/ComboBox";
import { DateInput } from "../../../../components/DateInput";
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
    countries,
    states,
    cities,
  } = useAddDestinationController();

  return (
    <Modal
      title="Add New Destination"
      open={isDestinationModalOpen}
      onClose={closeDestinationModal}
    >
      <div className="w-full">
        <div className="mb-4">
          <p className="text-muted-foreground">Add a new destination to your trip.</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 flex flex-col gap-4">
              <Controller
                name="country"
                control={control}
                render={({ field, fieldState }) => (
                  <ComboBox
                    autoComplete="off"
                    name={field.name}
                    placeholder="Country"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                    options={countries}
                  />
                )}
              />

              <Controller
                name="state"
                control={control}
                render={({ field, fieldState }) => (
                  <ComboBox
                    autoComplete=""
                    name={field.name}
                    placeholder="State"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                    options={states}
                  />
                )}
              />

              <Controller
                name="city"
                control={control}
                render={({ field, fieldState }) => (
                  <ComboBox
                    name={field.name}
                    placeholder="City"
                    value={field.value}
                    onChange={field.onChange}
                    error={fieldState.error?.message}
                    options={cities}
                  />
                )}
              />
            </div>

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
