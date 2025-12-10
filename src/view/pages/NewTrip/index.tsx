import { ArrowLeftIcon } from "@radix-ui/react-icons";
import { Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { DateInput } from "../../components/DateInput";
import { MapPinIcon } from "../../components/icons/MapPinIcon";
import PlaneIcon from "../../components/icons/PlaneIcon";
import { Input } from "../../components/Input";
import { Select } from "../../components/Select";
import { useNewTripController } from "./useNewTripController";

export default function NewTrip() {
  const navigate = useNavigate();
  const { register, isPending, handleSubmit, errors, control, currencies, isCurrenciesLoading } =
    useNewTripController();

  return (
    <div className="flex flex-col gap-4 m-3 md:mx-8 lg:mx-14">
      <header className="flex gap-4">
        <div
          onClick={() => navigate(-1)}
          className="p-2 rounded-md cursor-pointer transition-all hover:bg-secondary"
        >
          <ArrowLeftIcon className="h-5 w-5" />
        </div>

        <div className="flex items-center gap-2">
          <PlaneIcon className="text-primary font-bold" />
          <h1 className="text-2xl font-bold">Create New Trip</h1>
        </div>
      </header>

      <div className="bg-secondary-50 shadow-sm rounded-2xl p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-1">
            <MapPinIcon className="text-primary font-bold" />
            <h2 className="text-xl font-bold">Trip Details</h2>
          </div>

          <p>
            Let's start planning your next adventure! Fill in the basic information about your trip.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            type="text"
            placeholder="Trip Title"
            error={errors.title?.message}
            {...register("title")}
          />

          <div className="flex flex-col lg:flex-row gap-4 ">
            <Input
              type="number"
              placeholder="Total Budget"
              error={errors.totalBudget?.message}
              {...register("totalBudget", { valueAsNumber: true })}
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
                  disabled={isCurrenciesLoading}
                />
              )}
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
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
                />
              )}
            />

            <Controller
              name="endDate"
              control={control}
              render={({ field, fieldState }) => (
                <DateInput
                  name={field.name}
                  placeholder="End Date"
                  value={field.value}
                  onChange={field.onChange}
                  error={fieldState.error?.message}
                />
              )}
            />
          </div>

          <Input
            type="text"
            placeholder="Description"
            error={errors.description?.message}
            {...register("description")}
          />

          <Button className="w-full" type="submit" variant="accent" isPending={isPending}>
            Create trip
          </Button>
        </form>
      </div>
    </div>
  );
}
