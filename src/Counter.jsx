import { Component } from "react";

/*
- first constructor call then render call.
- constructor call ones, but render call every change of component code.
*/

/*
    ================================
    📌 React Class Component Lifecycle
    ================================

    Lifecycle methods let you run code 
    at specific points in a component's life.

    --------------------------------
    #1 constructor(props)
    --------------------------------
    - Called when the component is initialized.
    - Good place to initialize `state` or bind methods.
    - ⚠️ Do NOT make API calls here (component not yet mounted).
    
    Order of execution when component loads:
        constructor -> render -> componentDidMount

    --------------------------------
    #2 render()
    --------------------------------
    - Pure function: Returns JSX (UI).
    - Should be free of side effects (no API calls, timers, etc).
    - Gets called:
        - On initial mount
        - On every state/prop change

    --------------------------------
    #3 componentDidMount()
    --------------------------------
    - Executes **once after first render** (mounting phase).
    - Equivalent to `useEffect(() => {...}, [])` in functional components.
    - ✅ Use cases:
        - Fetch API data
        - Start subscriptions / listeners
        - Initialize 3rd-party libraries
    - ⚠️ Runs only once.

    --------------------------------
    #4 componentDidUpdate(prevProps, prevState)
    --------------------------------
    - Executes **after every re-render** (update phase).
    - Equivalent to `useEffect(() => {...}, [dependency])`.
    - ✅ Use cases:
        - Perform actions when certain props/state changes
        - Fetch data on prop change
    - ⚠️ Important: Wrap in condition to avoid infinite loops.
        Example:
            if (prevState.count !== this.state.count) {
                // Do something when count changes
            }

    --------------------------------
    #5 componentWillUnmount()
    --------------------------------
    - Executes just before component is removed from DOM.
    - Equivalent to cleanup function in `useEffect`.
    - ✅ Use cases:
        - Clear timers / intervals
        - Cancel network requests
        - Remove event listeners / subscriptions

    --------------------------------
    #6 shouldComponentUpdate(nextProps, nextState)
    --------------------------------
    - Called before re-render.
    - Lets you control whether a component re-renders or not.
    - Useful for performance optimization (like React.memo).
    - ✅ Return true → re-render
      ✅ Return false → skip re-render

    --------------------------------
    #7 static getDerivedStateFromProps(props, state)
    --------------------------------
    - Rarely used.
    - Runs before every render (both initial + updates).
    - Lets you update state based on changes in props.
    - ⚠️ Be careful, can cause bugs if overused.

    --------------------------------
    #8 getSnapshotBeforeUpdate(prevProps, prevState)
    --------------------------------
    - Runs just before DOM updates are flushed.
    - Use case: Capture info (like scroll position) before update.
    - Rarely used in real projects.

    ================================
    🔄 Quick Comparison with Functional Components
    ================================
    - componentDidMount   → useEffect(() => {...}, [])
    - componentDidUpdate  → useEffect(() => {...}, [dep])
    - componentWillUnmount → useEffect(() => { return () => {...} }, [])
    - shouldComponentUpdate → React.memo / useMemo
*/



class Counter extends Component {
  constructor(props) // pass as a parameter
  {
    // super(props);
    super();

    // console.log(this.props) // udefined 
    // console.log(props) // {name:""}

    // console.log(this.props) // pass props into super function also

    this.state = {
      count: 0,
    // count2: 10, // all other state also, define here don't create another object
    };
  }

  handleClick = () => {
    this.setState({ count: this.state.count + 1 }); 
    // this.setState({ count2: this.state.count + 1 });  // every time write state name before update
  };

  handleInputChange = (e) => {
    this.setState({ count: Number(e.target.value) || 0 }); // converts input string to number
  };

  render() {
    const { name } = this.props;
    const { count } = this.state;
    return (
      <>
        <h1>{name}</h1>
        <h1>Count : {count}</h1>
        <input type="number" value={count} onChange={this.handleInputChange} />
        <button onClick={this.handleClick}>Click</button>
      </>
    );
  }
}

export default Counter;
