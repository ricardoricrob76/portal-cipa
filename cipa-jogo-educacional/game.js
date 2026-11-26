const Game = (() => {
  let state = {
    playerName: "",
    points: 0,
    lives: 3,
    currentLevel: 0,
    currentMission: 0,
    completedMissions: new Set(),
    badges: [],
    answered: false
  };

  const save = () => localStorage.setItem("cipa_game", JSON.stringify({
    ...state,
    completedMissions: [...state.completedMissions]
  }));

  const load = () => {
    const d = localStorage.getItem("cipa_game");
    if (d) {
      const p = JSON.parse(d);
      state = { ...p, completedMissions: new Set(p.completedMissions) };
    }
  };

  const reset = () => {
    localStorage.removeItem("cipa_game");
    state = { playerName: "", points: 0, lives: 3, currentLevel: 0, currentMission: 0, completedMissions: new Set(), badges: [], answered: false };
  };

  const getCurrentLevel = () => GAME_DATA.levels[state.currentLevel];
  const getCurrentMission = () => getCurrentLevel()?.missions[state.currentMission];

  const getTotalXP = () => GAME_DATA.levels.reduce((t, l) => t + l.missions.reduce((s, m) => s + m.xp, 0), 0);

  const getProgress = () => {
    const total = GAME_DATA.levels.reduce((t, l) => t + l.missions.length, 0);
    return Math.round((state.completedMissions.size / total) * 100);
  };

  const answer = (idx) => {
    if (state.answered) return null;
    const mission = getCurrentMission();
    const correct = idx === mission.correct;
    state.answered = true;
    if (correct) {
      state.points += mission.xp;
      state.completedMissions.add(mission.id);
    } else {
      state.lives = Math.max(0, state.lives - 1);
    }
    save();
    return { correct, explanation: mission.explanation, xp: mission.xp };
  };

  const nextMission = () => {
    const level = getCurrentLevel();
    state.answered = false;
    if (state.currentMission < level.missions.length - 1) {
      state.currentMission++;
      return "mission";
    }
    // Check if all missions in level completed
    const allDone = level.missions.every(m => state.completedMissions.has(m.id));
    if (allDone && !state.badges.includes(level.badge.name)) {
      state.badges.push(level.badge.name);
    }
    if (state.currentLevel < GAME_DATA.levels.length - 1) {
      const nextLevel = GAME_DATA.levels[state.currentLevel + 1];
      if (state.points >= nextLevel.minPoints) {
        state.currentLevel++;
        state.currentMission = 0;
        save();
        return "levelup";
      }
    }
    save();
    return "levelend";
  };

  const canAccessLevel = (levelIdx) => {
    if (levelIdx === 0) return true;
    return state.points >= GAME_DATA.levels[levelIdx].minPoints;
  };

  const isLevelComplete = (levelIdx) => {
    return GAME_DATA.levels[levelIdx].missions.every(m => state.completedMissions.has(m.id));
  };

  return { state, save, load, reset, getCurrentLevel, getCurrentMission, getTotalXP, getProgress, answer, nextMission, canAccessLevel, isLevelComplete };
})();
