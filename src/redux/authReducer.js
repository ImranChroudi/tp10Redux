
const initialState = {
  isAuthenticated: false,
  user: null,
  users: [],
};

export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "CHECK_AUTH": {
      return state.isAuthenticated !== true;
    }
    case "LOGIN": {
        if (action.payload === null) {
        return {
          type: "LOGOUT",
        };
      }
      const userExist = state.users && state.users.find(
        (u) => u.email === action.payload.email && u.password === action.payload.password
      );
      if (!userExist) {
        console.log(userExist);
        alert("User does not exist");
        return state;
      }
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    }
    case "LOGOUT": {
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading : false
      };
    }
    case "REGISTER": {
      console.log(state.users);
      return {
        ...state,
        user: action.payload,
        users: [...state.users, action.payload],
      };
    }
    default: {
      return state;
    }
  }
};
