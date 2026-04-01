import React from 'react';
import ProjectButton from './components/ProjectButton';

const projects = [
  { name: "Project 06", url: "https://react06.vercel.app/" },
  { name: "Project 08", url: "https://react08.vercel.app/" },
  { name: "Things React", url: "https://thingsreact-murex.vercel.app/" },
  { name: "Project 03", url: "https://react03-six.vercel.app/" },
  { name: "Project 04", url: "https://react04-six.vercel.app/" },
  { name: "Project 05", url: "https://react05-tan.vercel.app/" },
];

function App() {
  return (
    <div style={styles.container}>
      <h1>My React Deployments</h1>

      <div style={styles.buttonContainer}>
        {projects.map((proj) => (
          <ProjectButton
            key={proj.url} // better than index
            label={proj.name}
            url={proj.url}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    marginTop: '50px',
  },
  buttonContainer: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '10px', // adds spacing between buttons
  },
};

export default App;