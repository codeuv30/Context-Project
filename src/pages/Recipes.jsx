import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

const getFirstImage = (image) => {
  if (!image) return null;
  const first = Object.values(image)[0];
  return first?.url || first?.src || first?.path || null;
};

const Recipes = () => {
  const { data, setData } = useContext(RecipeContext);

  const getRandomImgUrl = () => {
    const imgs = [
      "https://imgs.search.brave.com/iqdBWpwEIy8xWe4YDxHTUiqM35v397gB9ZJXZt2UWgQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTIw/NjkzMjQ4L3Bob3Rv/L2Rvc2Etd2l0aC1z/YW1iYXItYW5kLWNo/dXRlbnktdWR1cGkt/a2FybmF0YWthLWlu/ZGlhLWFzaWEuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPUcz/QzI5N0FzUWtCUmdT/SV9tLWZCWnhXeXJW/NTluVjR5Rm5jUV9L/TmZxUWs9",
      "https://cdn.create.vista.com/api/media/medium/709418840/stock-photo-pizza-jerky-meat-ham-olives-cheese-herbs-sauces-olive-oil?token=",
    ]

    const randomIndex = Math.round(Math.random() * imgs.length);

    const imgUrl = imgs[randomIndex];

    return imgUrl;
  }

  return (
    <div className="min-h-screen bg-[#1E2939] py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
        {data.map((recipe) => {
          const imgUrl = getFirstImage(recipe.image) || getRandomImgUrl();

          return (
            <div
              key={recipe.id}
              className="flex flex-col overflow-hidden rounded-lg border border-[#231E39] bg-[#393532]"
            >
              {imgUrl ? (
                <img
                  src={imgUrl}
                  alt={recipe.title}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="h-44 w-full bg-[#231E39]" />
              )}

              <div className="flex-1 p-4">
                <span className="mb-2.5 inline-block rounded-full bg-[#E1D6C6] px-2.5 py-0.5 text-[11px] uppercase tracking-wide text-[#1E2939]">
                  {recipe.category}
                </span>

                <h2 className="mb-1.5 text-lg leading-tight text-[#E1D6C6]">
                  {recipe.title}
                </h2>

                <p className="mb-3 text-[13px] text-[#E1D6C6] opacity-60">
                  by {recipe.chef}
                </p>

                <p className="text-sm text-[#E1D6C6] opacity-85">
                  {recipe.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Recipes;