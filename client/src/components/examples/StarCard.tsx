import StarCard from '../StarCard';

export default function StarCardExample() {
  return (
    <div className="p-8">
      <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
        <StarCard designType="sparkle" timestamp={new Date()} id="1" />
        <StarCard designType="cat" timestamp={new Date()} id="2" />
        <StarCard designType="rocket" timestamp={new Date()} id="3" />
        <StarCard designType="trophy" timestamp={new Date()} id="4" />
        <StarCard designType="rainbow" timestamp={new Date()} id="5" />
      </div>
    </div>
  );
}
