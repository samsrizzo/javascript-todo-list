/**initial_model is the state to which the model will return when mounting the Todo lIST App 
 * and when the RESET action is called
 */

var initial_model = {
    todos: [],
    hash: "#/"
}

/**
 * module.exports is needed to run the Node.js functions
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        model: initial_model,
        update: update
    }
}

/**
 * `update` transforms the `model` based on the `action`.
 * @param {String} action - the desired action to perform on the model.
 * @param {Object} model - the App's (current) model (or "state").
 * @param {String} data - the data we want to "apply" to the item.
 * @return {Object} new_model - the transformed model.
 */
function update(action, model, data) {
    var new_model = JSON.parse(JSON.stringify(model)) // clone the model
    switch (action) {           // action (STRING) determines which case

        case 'ADD':            //Adding a todo to model
            new_model.todos.push({
                id: model.todos.length + 1,
                title: data,
                done: false
            });
            break;

        case 'TOGGLE':
            const todo = new_model.todos.find(todo => todo.id === Number(data));    //find todo to be toggled
            const index = new_model.todos.findIndex(todo => todo.id === Number(data)); //find its index in new_model.todos array
            if (todo) {
                todo.done = !todo.done;         //toggle done feature
            }
            new_model.todos[index] = todo;      //replace old todo with toggled todo
            break;

       
         default:                // if action unrecognised
            return model;       //return model unmodified
            }
            return new_model;
    }

