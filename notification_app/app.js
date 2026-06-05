const notifications = [
  {
    ID: "1",
    Type: "Placement",
    Message: "Company hiring",
    Timestamp: "2026-04-22 17:51:18"
  },
  {
    ID: "2",
    Type: "Result",
    Message: "Mid Sem Results",
    Timestamp: "2026-04-22 17:50:54"
  },
  {
    ID: "3",
    Type: "Event",
    Message: "Tech Fest",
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

  return (
    new Date(b.Timestamp) -
    new Date(a.Timestamp)
  );
});

const topN = notifications.slice(0, 3);

console.log(topN);