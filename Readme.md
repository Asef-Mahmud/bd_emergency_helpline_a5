1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Answer: All of the methods mentioned above are the selection methods of DOM API. The first one i.e. getElementById is a method to select an element using an unique id, whereas getElementsByClassName focusses on getting multiple elements using a class name. The former returns a single element, whereas the latter returns an HTML collection.

On the other hand, querySelector selects the first element that matches the CSS selector, and querySelectorAll catches all the elements that matches the CSS selector. The former one returns a single element, whereas the latter return a nodelist.  

---------------------X----------------------------X---------------------------

2. How do you create and insert a new element into the DOM?

Answer: We use two methods we create and insert a new element into the DOM.
Generally, using .createElement() a new element is created and using .appendChild(), the new element is inserted into the DOM. 

---------------------X----------------------------X---------------------------

3. What is Event Bubbling and how does it work?

Answer: Event Bubbling means the event is handled first on the innermost element and then propagates upward to outer elements. Event Bubbling works using a bottom-up approach. Event starts at the target element and then bubbles up through its ancestors


---------------------X----------------------------X---------------------------
4. What is Event Delegation in JavaScript? Why is it useful?

Answer: In simple words, event delegation, in Javascript, is delegating an event listener to a parent element instead of adding separate listeners to many child elements. The parent catches the event that bubbles up from the children. It is useful because fewer event listeners are used, which improves performance and reduces memory usage. Moreover, it works for new child elements added later, i.e. works for dynamic elements as well. 



---------------------X----------------------------X---------------------------
5. What is the difference between preventDefault() and stopPropagation() methods?

Answer: preventDefault() is a method that halts the default action of an element from happening. The best example is the example of form. Usually, submitting a form reloads the page and in order to stop this default behavior, preventDefault() method can be used. 

On the other hand, stopPropagation() method stops an event from continuing to bubble up or capturing down the DOM tree. If used, other listeners on ancestor elements (excluding those on the same element) will not run. 


---------------------X----------------------------X---------------------------






