


// import React, { useEffect, useState } from "react";
// import PropTypes from "prop-types";
// import { get, setFormErrorSet, set, subscribe } from "../../store/index";


// const QRepeat = ({
//   children,
//   applyIntoTableCell,
//   targetKey,
//   tailwaindClasses,
//   widgetId
   
// }) => {

//   const [dataRepeat, setdataRepeat] = useState();


//   const textComponents = [
//     "QParagraph",
//     "QTextH1",
//     "QTextH2",
//     "QTextH3",
//     "QTextH4",
//     "QTextH5",
//     "QTextH6",
//     "QButton",
//   ];


//     useEffect(() => {
//       const unsubscribe = subscribe(() => {
//         const newValue = get(widgetId);
//         setdataRepeat(newValue);
//       });
  
//       return () => unsubscribe();
//     }, []);



// // Pick correct data array based on targetKey
// let selectedData = [];

//   if (Array.isArray(dataRepeat)) {
//     // 🔎 If dataRepeat is array → search targetKey in each object
//     selectedData = dataRepeat.flatMap((item) =>
//       Array.isArray(item[targetKey]) ? item[targetKey] : []
//     );
//   } else if (typeof dataRepeat === "object") {
//     // 🔎 If dataRepeat is object → find first array key (like 'data')
//     const firstArrayKey = Object.keys(dataRepeat).find((key) =>
//       Array.isArray(dataRepeat[key])
//     );

//     if (firstArrayKey) {
//       const mainArray = dataRepeat[firstArrayKey];

//       selectedData = mainArray.flatMap((item) =>
//         Array.isArray(item[targetKey]) ? item[targetKey] : []
//       );
//     }
//   }


//   const processElement = (element, row) => {
//     if (!React.isValidElement(element)) return element;

//     const typeName = element.type?.displayName || element.type?.name;
//     const updatedProps = {};

//     if (textComponents.includes(typeName)) {
//       if (element.props.tagKey) {
//         updatedProps.headerText = row[element.props.tagKey] ?? "";
//       }
//     } else if (typeName === "QImage") {
//       if (element.props.tagKey) {
//         updatedProps.bgUrl = row[element.props.tagKey] ?? "";
//       }
//     }

//     const newChildren = element.props.children
//       ? React.Children.map(element.props.children, (child) =>
//           processElement(child, row)
//         )
//       : element.props.children;

//     return React.cloneElement(element, {
//       ...element.props,
//       ...updatedProps,
//       children: newChildren,
//       applyIntoTableCell,
//     });
//   };

//   return (
//     <>
//       {selectedData.map((row, rowIndex) => (
//         <div
//           key={rowIndex}
//           className={`${applyIntoTableCell || ""} ${tailwaindClasses || ""}`}
//         >
//           {React.Children.map(children, (child) => processElement(child, row))}
//         </div>
//       ))}
//     </>
//   );
// };

// QRepeat.propTypes = {
//   children: PropTypes.node,
//   applyIntoTableCell: PropTypes.string,
//   targetKey: PropTypes.string,
//   tailwaindClasses: PropTypes.string,
//   dataRepeat: PropTypes.oneOfType([PropTypes.array, PropTypes.object]), // supports both
// };

// QRepeat.displayName = "QRepeat";

// export default QRepeat;








import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { get, subscribe } from "../../store/index";

const QRepeat = ({
  children,
  applyIntoTableCell,
  tailwaindClasses,
  widgetId
}) => {
  const [dataRepeat, setdataRepeat] = useState();
  const [targetKey, setTargetKey] = useState();

  const textComponents = [
    "QText",
    "QParagraph",
    "QTextH1",
    "QTextH2",
    "QTextH3",
    "QTextH4",
    "QTextH5",
    "QTextH6",
    "QButton",
  ];

  useEffect(() => {
    const unsubscribe = subscribe(() => {
      const newValue = get(widgetId);
      setdataRepeat(newValue);

      // ✅ Dynamically update targetKey from store
      const datasetPath = get(widgetId + "_dataset_path");
      if (datasetPath) {
        setTargetKey(datasetPath);
      }
    });

    return () => unsubscribe();
  }, []);

  // ✅ Function to resolve targetKey (no [:], just path)
  const resolveTargetKey = (data, targetKey) => {
    if (!data || !targetKey) return [];

    let path = targetKey.replace(/^\$\./, ""); // remove "$."
    const segments = path.split(".");
    let current = data;

    for (const segment of segments) {
      if (current == null) return [];

      // if (Array.isArray(current)) {
      //   // if current is array, collect this segment from each object
      //   current = current.flatMap(item => item?.[segment] ?? []);
      // } else {
      //   current = current[segment];
      // }

      if (Array.isArray(current)) {
          // Only take first object, not all
          current = current[0]?.[segment];
        } else {
          current = current?.[segment];
      }

    }

    // After walking path, ensure we always return array
    if (Array.isArray(current)) return current;
    if (current && typeof current === "object") return [current];
    return [];
  };

  // ✅ Get selected data dynamically
  const selectedData = resolveTargetKey(dataRepeat, targetKey);

  // Process children recursively
  const processElement = (element, row) => {
    if (!React.isValidElement(element)) return element;

    const typeName = element.type?.displayName || element.type?.name;
    const updatedProps = {};

    if (textComponents.includes(typeName)) {
      if (element.props.tagKey) {
        updatedProps.headerText = row[element.props.tagKey] ?? "";
      }
    } else if (typeName === "QImage") {
      if (element.props.tagKey) {
        updatedProps.bgUrl = row[element.props.tagKey] ?? "";
      }
    }

    const newChildren = element.props.children
      ? React.Children.map(element.props.children, (child) =>
          processElement(child, row)
        )
      : element.props.children;

    return React.cloneElement(element, {
      ...element.props,
      ...updatedProps,
      children: newChildren,
      applyIntoTableCell,
    });
  };

  return (
    <>
      {selectedData.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className={`${applyIntoTableCell || ""} ${tailwaindClasses || ""}`}
        >
          {React.Children.map(children, (child) => processElement(child, row))}
        </div>
      ))}
    </>
  );
};

QRepeat.propTypes = {
  children: PropTypes.node,
  applyIntoTableCell: PropTypes.string,
  targetKey: PropTypes.string,
  tailwaindClasses: PropTypes.string,
  dataRepeat: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
};

QRepeat.displayName = "QRepeat";

export default QRepeat;

