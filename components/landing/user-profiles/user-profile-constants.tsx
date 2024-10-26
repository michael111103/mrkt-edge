type UserProfile = {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
};

const UserProfiles: UserProfile[] = [
  {
    name: "Nolan Green",
    title: "Forex Specialist",
    description:
      '"The dashboard has been a game changer, I\'ve levelled up my trading ever since"',
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Brandon Carter",
    title: "Crypto Investor",
    description:
      '"The perspective financial data has given me has changed the way I think about Trading"',
    imageUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    name: "Martha Li",
    title: "Stocks Day Trader",
    description:
      '"With this dashboard I\'ve been able to make informed investment decisions"',
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default UserProfiles;
