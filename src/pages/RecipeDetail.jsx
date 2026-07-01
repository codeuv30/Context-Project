import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import Markdown from "react-markdown";
import { useParams, NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ACCENT = "#C9A24B";
const FIELD_CLASS = "w-full bg-transparent border-b border-[#393532] outline-0 py-2 px-1 placeholder:text-[#d5ccc5] focus:border-[#e1d6c6] transition-colors duration-200";
const CATEGORIES = [{ value: "cat-1", label: "Categories 1" }, { value: "cat-2", label: "Categories 2" }, { value: "cat-3", label: "Categories 3" }];
const FIELDS = [
  { name: "image", label: "Cover Image", placeholder: "Enter image url" },
  { name: "title", label: "Title", placeholder: "e.g. Spicy Garlic Noodles" },
  { name: "description", label: "Description", placeholder: "A short, tasty summary" },
  { name: "chef", label: "Chef", placeholder: "Who's cooking?" },
  { name: "ingredients", label: "Ingredients", placeholder: "Separate with commas", area: true },
];

const toArr = (v) => v?.split(",").map((s) => s.trim()).filter(Boolean) ?? [];

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const deleteRef = useRef(null);
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const data = await res.json();
        if (cancelled) return;
        setRecipe(data);
        reset({
          image: data.image,
          title: data.name,
          description: data.tags?.join(", ") ?? "",
          chef: data.mealType?.join(", ") ?? "",
          ingredients: data.ingredients?.join(", ") ?? "",
          instructions: data.instructions?.join("\n") ?? "",
          category: "",
        });
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, [id, reset]);

  async function onSubmit(data) {
    await fetch(`https://dummyjson.com/recipes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    // dummyjson's mock response drops most fields, so merge form data locally instead
    setRecipe((prev) => ({
      ...prev,
      name: data.title,
      image: data.image,
      tags: toArr(data.description),
      mealType: toArr(data.chef),
      ingredients: toArr(data.ingredients),
      instructions: data.instructions.split("\n").filter(Boolean),
    }));
    toast.success("Recipe updated successfully!");
  }

  async function handleDelete() {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;
    deleteRef.current.disabled = true;
    await fetch(`https://dummyjson.com/recipes/${id}`, { method: "DELETE" });
    toast.success("Recipe deleted successfully!");
    navigate("/recipes");
  }

  if (loading) return <div className="min-h-screen bg-[#1E2939]" />;
  if (error) return <div className="min-h-screen bg-[#1E2939] text-[#E1D6C6] p-8">Failed to load: {error}</div>;
  if (!recipe) return null;

  const { name, image, cuisine, difficulty, caloriesPerServing, prepTimeMinutes, cookTimeMinutes, servings, rating, reviewCount, tags, mealType, ingredients, instructions } = recipe;
  const instructionsValue = watch("instructions");
  const stats = [["Prep", `${prepTimeMinutes} min`], ["Cook", `${cookTimeMinutes} min`], ["Servings", servings], ["Calories", `${caloriesPerServing} / serving`]];

  return (
    <div className="h-full w-full bg-[#1E2939] text-[#E1D6C6] py-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between mb-6">
          <NavLink to="/recipes" className="text-sm opacity-70 hover:opacity-100">← Back to recipes</NavLink>
          <button ref={deleteRef} onClick={() => setTimeout(handleDelete, 500)}
            className="text-sm bg-red-500 text-white px-2 py-2 rounded hover:bg-red-600">
            Delete Recipe
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden border border-[#231E39] mb-6">
          <img src={image} alt={name} className="w-full h-64 md:h-80 object-cover" />
        </div>

        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
          <h1 className="text-2xl md:text-3xl font-bold">{name}</h1>
          <span className="px-3 py-1 rounded-full text-sm font-semibold bg-[#231E39]" style={{ color: ACCENT }}>
            ★ {rating} <span className="opacity-60 font-normal">({reviewCount})</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 text-xs opacity-75">
          <span className="bg-[#393532] px-2.5 py-1 rounded-full">{cuisine}</span>
          <span className="bg-[#393532] px-2.5 py-1 rounded-full">{difficulty}</span>
          {mealType?.map((m) => <span key={m} className="bg-[#393532] px-2.5 py-1 rounded-full">{m}</span>)}
          {tags?.map((t) => <span key={t} className="bg-[#231E39] px-2.5 py-1 rounded-full">#{t}</span>)}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {stats.map(([label, value]) => (
            <div key={label} className="bg-[#231E39] rounded-xl p-4 text-center border border-[#393532]">
              <div className="text-xs opacity-60 mb-1">{label}</div>
              <div className="font-semibold text-sm">{value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <h2 className="text-lg font-semibold mb-4">Ingredients</h2>
            <ul className="space-y-2">
              {ingredients?.map((ing, i) => (
                <li key={i} className="flex items-start gap-2 bg-[#231E39] rounded-lg px-3 py-2 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ACCENT }} />
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="text-lg font-semibold mb-4">Instructions</h2>
            <ol className="space-y-3">
              {instructions?.map((step, i) => (
                <li key={i} className="flex gap-3 bg-[#231E39] rounded-lg px-3 py-2.5 text-sm">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-[#1E2939]" style={{ background: ACCENT }}>{i + 1}</span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6 max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold">Update this Recipe</h1>
        {FIELDS.map(({ name, label, placeholder, area }) => (
          <label key={name} className="flex flex-col gap-1">
            <span className="text-sm font-semibold">{label}</span>
            {area
              ? <textarea className={`${FIELD_CLASS} resize-none min-h-[80px]`} placeholder={placeholder} {...register(name, { required: `${label} is required` })} />
              : <input className={FIELD_CLASS} type="text" placeholder={placeholder} {...register(name, { required: `${label} is required` })} />}
            <small className="text-red-400 text-xs min-h-[18px] block">{errors[name]?.message}</small>
          </label>
        ))}

        <label className="flex flex-col gap-1">
          <span className="text-sm font-semibold">Instructions (Markdown)</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <textarea className={`${FIELD_CLASS} resize-none min-h-[180px]`} placeholder="Write steps using markdown..."
              {...register("instructions", { required: "Instructions are required" })} />
            <div className="prose prose-invert prose-sm max-w-none bg-[#231E39] rounded-lg p-3 overflow-auto">
              <Markdown>{instructionsValue}</Markdown>
            </div>
          </div>
          <small className="text-red-400 text-xs min-h-[18px] block">{errors.instructions?.message}</small>
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-semibold">Category</span>
          <select className={FIELD_CLASS} {...register("category", { required: "Category is required" })}>
            <option value="">Select a Category</option>
            {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
          <small className="text-red-400 text-xs min-h-[18px] block">{errors.category?.message}</small>
        </label>

        <button type="submit" className="mt-2 bg-[#e1d6c6] text-[#1e2939] font-semibold py-2 rounded-md hover:opacity-90">
          Update Recipe
        </button>
      </form>
    </div>
  );
}