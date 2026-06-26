import teams from "../data/teams";

function TeamList() {
  return (
    <div className="right">
      <h1 className="section-title">Team List Section</h1>
      <section className="team-list-section">
        {teams.map((team) => (
          <div key={team.id}>
            <div className="team-card">
              <p>{team.name} Team ({team.id})</p>
            </div>
            {team.children.map((child) => (
              <div key={child.id} className="team-card child-card">
                <p>{child.name} Team ({child.id})</p>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}

export default TeamList;