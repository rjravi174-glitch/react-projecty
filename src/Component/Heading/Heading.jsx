
const Heading = (props) => {
  return (
    <div className="w-fit max-w-full mx-auto px-4">
      <h2 className="text-center text-4xl sm:text-5xl font-bold leading-tight">
        <span className="text-orange-500">{props.highlight}</span> {props.heading}
      </h2>

      <div className="w-1/2 min-w-20 max-w-36 h-1 bg-orange-300 mt-3 sm:mt-5 ml-auto" />
    </div>
  );
};

export default Heading;
