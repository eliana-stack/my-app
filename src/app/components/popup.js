export default function PopUp({hidePopUp, name, price , quantity , description , submit  }) {
  return (
    <div className="fixed w-full h-screen bg-black/30 top-0 left-0 flex flex-col justify-center items-center">
      <div className="w-[55vh] h-[58vh] bg-white shadow-2xl rounded-4xl p-4 flex flex-col gap-4">
        <div className="flex justify-between">
          <p className="text-3xl font-bold">Add product</p>
          <button
            onClick={hidePopUp}
            className="text-3xl font-bold text-red-400"
          >
            X
          </button>
        </div>
        <hr className="border-2 border-blue-600"></hr>
        <form onSubmit={submit} className="w-full flex flex-col gap-4">
          <input
          onChange={name}
            className="border p-4 shadow-2xl rounded-2xl"
            placeholder="product name ..."
          ></input>
          <div className="w-full grid grid-cols-2 gap-4">
            <input
             onChange={price}
              className="border p-4 shadow-2xl rounded-2xl"
              placeholder="price ..."
            ></input>
            <input
             onChange={quantity}
              className="border p-4 shadow-2xl rounded-2xl"
              placeholder="Quantity ..."
            ></input>
          </div>
          <textarea
           onChange={description}
            rows={4}
            className="border p-4 shadow-2xl rounded-2xl"
            placeholder="Description ..."
          />
          <button className="rounded-2xl text-xl p-4 bg-blue-600 text-white font-bold">
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
