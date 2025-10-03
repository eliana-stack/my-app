export default function Product({ del, name, price, quantity, description }) {
  return (
    <div className="w-100 border p-4 shadow-2xl rounded-2xl flex flex-col gap-2">
       <button
            onClick={del}
            className="text-3xl self-end font-bold text-red-400"
          >
            Delete
          </button>
      <p className="text-center font-bold text-2xl">{name}</p>
      <p>{price}</p>
      <p>{quantity}</p>
      <p>{description}</p>
    </div>
  );
}
