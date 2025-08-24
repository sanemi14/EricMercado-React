export default function ItemListContainer({ greeting }) {
  return (
    <div className="flex justify-center items-center h-[calc(100vh-80px)] px-6">
      <h2 className="text-3xl font-semibold text-gray-700 text-justify max-w-3xl">{greeting}</h2>
    </div>
  );
}
