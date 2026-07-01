// Create.jsx
import { useForm } from "react-hook-form";
import Markdown from "../components/Markdown";
import { nanoid } from "nanoid";
import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const FIELD_CLASS =
  "w-full bg-transparent border-b border-[#393532] outline-0 py-2 px-1 placeholder:text-[#d5ccc5] focus:border-[#e1d6c6] transition-colors duration-200";

const ERROR_CLASS = "text-red-400 min-h-[18px] block text-xs";

const CATEGORIES = [
  { value: "cat-1", label: "Categories 1" },
  { value: "cat-2", label: "Categories 2" },
  { value: "cat-3", label: "Categories 3" },
];

const Create = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const instructions = watch("instructions", "");

  const { data, setData } = useContext(RecipeContext);

  const navigate = useNavigate();

  const onSubmit = (newData) => {
    newData.id = nanoid();

    const copyData = [...data];
    copyData.push(newData);

    localStorage.setItem("data", JSON.stringify(copyData));

    setData(copyData);

    toast.success("Recipe created successfully!");

    navigate("/recipes");

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6 max-w-2xl mx-auto p-6 text-[#e1d6c6] w-full"
    >
      <h1 className="text-2xl font-bold">Create a Recipe</h1>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Cover Image</span>
        <input
          className={FIELD_CLASS}
          {...register("image", { required: "Image is required" })}
          type="file"
        />
        <small className={ERROR_CLASS}>{errors.image?.message}</small>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Title</span>
        <input
          className={FIELD_CLASS}
          {...register("title", { required: "Title is required" })}
          type="text"
          placeholder="e.g. Spicy Garlic Noodles"
        />
        <small className={ERROR_CLASS}>{errors.title?.message}</small>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Description</span>
        <input
          className={FIELD_CLASS}
          {...register("description", { required: "Description is required" })}
          type="text"
          placeholder="A short, tasty summary"
        />
        <small className={ERROR_CLASS}>{errors.description?.message}</small>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Chef</span>
        <input
          className={FIELD_CLASS}
          {...register("chef", { required: "Chef is required" })}
          type="text"
          placeholder="Who's cooking?"
        />
        <small className={ERROR_CLASS}>{errors.chef?.message}</small>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Ingredients</span>
        <textarea
          className={`${FIELD_CLASS} resize-none min-h-[80px]`}
          {...register("ingredients", { required: "Ingredients are required" })}
          placeholder="Separate each ingredient with a comma"
        />
        <small className={ERROR_CLASS}>{errors.ingredients?.message}</small>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Instructions (Markdown)</span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <textarea
            className={`${FIELD_CLASS} resize-none min-h-[180px]`}
            {...register("instructions", {
              required: "Instructions are required",
            })}
            placeholder="Write steps using markdown..."
          />
          <Markdown content={instructions} />
        </div>
        <small className={ERROR_CLASS}>{errors.instructions?.message}</small>
      </label>

      <label className="flex flex-col gap-1">
        <span className="text-sm font-semibold">Category</span>
        <select
          className={FIELD_CLASS}
          {...register("category", { required: "Category is required" })}
        >
          <option className="bg-[#1e2939] text-[#d5ccc5]" value="">
            Select a Category
          </option>
          {CATEGORIES.map((cat) => (
            <option
              key={cat.value}
              className="bg-[#1e2939] text-[#e1d6c6]"
              value={cat.value}
            >
              {cat.label}
            </option>
          ))}
        </select>
        <small className={ERROR_CLASS}>{errors.category?.message}</small>
      </label>

      <button
        type="submit"
        className="mt-2 bg-[#e1d6c6] text-[#1e2939] font-semibold py-2 rounded-md hover:opacity-90 transition-opacity duration-200"
      >
        Publish Recipe
      </button>
    </form>
  );
};

export default Create;
