// // components/EnhancedActionFlow.jsx
// import React from "react";

// const QActionFlow = ({
//   actions = {},
//   triggers = {},
//   children,
//   wrapperElement = "div",
// }) => {
//   // Process triggers to handle both single and multiple actions
//   const eventHandlers = {};

//   Object.entries(triggers).forEach(([triggerName, actionConfig]) => {
//     eventHandlers[triggerName] = async (event) => {
//       try {
//         if (Array.isArray(actionConfig)) {
//           // Multiple actions for one trigger - execute in sequence
//           for (const actionName of actionConfig) {
//             if (typeof actionName === "string" && actions[actionName]) {
//               await actions[actionName](event);
//             } else if (typeof actionName === "function") {
//               await actionName(event);
//             }
//           }
//         } else if (typeof actionConfig === "string") {
//           // Single action by name
//           if (actions[actionConfig]) {
//             await actions[actionConfig](event);
//           }
//         } else if (typeof actionConfig === "function") {
//           // Single action as function
//           await actionConfig(event);
//         }
//       } catch (error) {
//         console.error(`Error in ${triggerName}:`, error);
//       }
//     };
//   });

//   // Special handling for form submit
//   if (eventHandlers.onSubmit) {
//     const originalSubmit = eventHandlers.onSubmit;
//     eventHandlers.onSubmit = (event) => {
//       event.preventDefault();
//       originalSubmit(event);
//     };
//   }

//   // Create wrapper component that handles the events
//   const WrapperElement = wrapperElement;

//   // Enhanced children with wrapper that captures events
//   const enhancedChildren = React.Children.map(children, (child) => {
//     if (React.isValidElement(child)) {
//       // Check if this is one of your custom widgets that needs special handling
//       const isCustomWidget =
//         child.type.displayName &&
//         (child.type.displayName.startsWith("Q") ||
//           ["QButton", "QInput", "QImage", "QFlex"].includes(
//             child.type.displayName
//           ));

//       if (isCustomWidget) {
//         // For custom widgets, wrap them in a element that captures events
//         return (
//           <WrapperElement
//             style={{
//               display: "inline-block",
//               // Preserve original button cursor if it's a QButton
//               cursor:
//                 child.type.displayName === "QButton" ? "pointer" : "pointer",
//             }}
//             {...eventHandlers}
//           >
//             {child}
//           </WrapperElement>
//         );
//       } else {
//         // For regular elements, inject handlers directly
//         return React.cloneElement(child, {
//           ...child.props,
//           ...eventHandlers,
//         });
//       }
//     }
//     return child;
//   });

//   return <>{enhancedChildren}</>;
// };

// export default QActionFlow;
// QActionFlow.displayName = 'QActionFlow';






import React from "react";
import { formSubmit } from "../../utils/formSubmit"; // ✅ Import the helper

const QActionFlow = ({
  actions = {},
  triggers = {},
  children,
  wrapperElement = "div",
}) => {
  const triggerFunctions = {
    formSubmit, // ✅ You can add more later (e.g. navigateTo, openModal, etc.)
  };

  const eventHandlers = {};

  Object.entries(triggers).forEach(([triggerName, actionConfig]) => {
    eventHandlers[triggerName] = async (event) => {
      try {
        if (Array.isArray(actionConfig)) {
          // Multiple actions for one trigger - execute in sequence
          for (const actionItem of actionConfig) {
            await handleAction(actionItem, event);
          }
        } else {
          await handleAction(actionConfig, event);
        }
      } catch (error) {
        console.error(`Error in ${triggerName}:`, error);
      }
    };
  });

  // 🧠 Handle different action types (string, function, object)
  const handleAction = async (actionItem, event) => {
    if (!actionItem) return;

    if (typeof actionItem === "string") {
      // Check named action from `actions`
      if (actions[actionItem]) await actions[actionItem](event);
    } else if (typeof actionItem === "function") {
      await actionItem(event);
    } else if (typeof actionItem === "object" && actionItem.fn) {
      // ✅ New: handle object-based triggers { fn, args }
      const fn = triggerFunctions[actionItem.fn];
      if (fn) await fn(actionItem.args || {}, event);
      else console.warn(`Trigger function ${actionItem.fn} not found`);
    }
  };

  // Optional: prevent default on form submits
  if (eventHandlers.onSubmit) {
    const originalSubmit = eventHandlers.onSubmit;
    eventHandlers.onSubmit = (event) => {
      event.preventDefault();
      originalSubmit(event);
    };
  }

  const WrapperElement = wrapperElement;

  const enhancedChildren = React.Children.map(children, (child) => {
    if (React.isValidElement(child)) {
      const isCustomWidget =
        child.type.displayName &&
        (child.type.displayName.startsWith("Q") ||
          ["QButton", "QInput", "QImage", "QFlex"].includes(
            child.type.displayName
          ));

      if (isCustomWidget) {
        return (
          <WrapperElement
            style={{
              display: "inline-block",
              cursor:
                child.type.displayName === "QButton" ? "pointer" : "pointer",
            }}
            {...eventHandlers}
          >
            {child}
          </WrapperElement>
        );
      } else {
        return React.cloneElement(child, {
          ...child.props,
          ...eventHandlers,
        });
      }
    }
    return child;
  });

  return <>{enhancedChildren}</>;
};

export default QActionFlow;
QActionFlow.displayName = "QActionFlow";
