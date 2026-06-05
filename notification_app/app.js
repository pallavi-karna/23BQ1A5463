const notifications = [
  {
    ID: "1",
    Type: "Placement",
    Message: "CSX Corporation hiring",
    Timestamp: "2026-04-22 17:51:18"
  },
  {
    ID: "2",
    Type: "Event",
    Message: "farewell",
    Timestamp: "2026-04-22 17:51:06"
  },
  {
    ID: "3",
    Type: "Result",
    Message: "mid-sem",
    Timestamp: "2026-04-22 17:50:54"
  },
  {
    ID: "4",
    Type: "Result",
    Message: "project-review",
    Timestamp: "2026-04-22 17:50:42"
  },
  {
    ID: "5",
    Type: "External",
    Message: "external",
    Timestamp: "2026-04-22 17:50:30"
  },
  {
    ID: "6",
    Type: "Result",
    Message: "project-review",
    Timestamp: "2026-04-22 17:50:18"
  },
  {
    ID: "7",
    Type: "Event",
    Message: "tech-fest",
    Timestamp: "2026-04-22 17:50:06"
  }
];

const priority = {
  Placement: 4,
  Result: 3,
  Event: 2,
  External: 1
};

notifications.sort((a, b) => {
  if (priority[b.Type] !== priority[a.Type]) {
    return priority[b.Type] - priority[a.Type];
  }

  return new Date(b.Timestamp) - new Date(a.Timestamp);
});

const topN = notifications.slice(0, 5);

console.log("Top Notifications:");
console.log(topN);