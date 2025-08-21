
/**
 * 'empty' deletes all the DOM elements from a specific 'root' element.
 * It is used to erase the DOM before re-rendering the app.
 * @param {Object} DOM node you want to empty
 * 
 */
function empty(node) {
    while (node.lastChild){
        node.removeChild(node.lastChild);
    }
}


/**
 * `mount` mounts the app in the "root" DOM Element.
 * @param  {Object} model store of the application's state.
 * @param  {Function} update how the application state is updated ("controller")
 * @param  {Function} view function that renders HTML/DOM elements with model.
 * @param  {String} root_element_id root DOM element in which the app is mounted
 */
function mount(model, update, view, root_element_id) {
  var root = document.getElementById(root_element_id); // root DOM element
  function signal (action) {                     // signal function takes action
    return function callback() {                // and returns callback
      var updatedModel = update(action, model); // update model for the action
      empty(root);                              // clear root el before rerender
      view(signal, updatedModel, root);         // subsequent re-rendering
    };
  };
  view(signal, model, root);                    // render initial model (once)
}




if (typeof module !== 'undefined'  && module.exports) {
    module.exports = {
        empty: empty,
        mount: mount
    }
}else { init(document); }