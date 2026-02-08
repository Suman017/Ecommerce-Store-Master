import React from "react";
import "./directoryItem.styles.scss";
import { useHistory } from "react-router-dom";

function DirectoryItem({ item }) {
  const { title, imageUrl, linkUrl } = item;
  const history = useHistory();

  return (
    <div
      className="directory-item"
      style={{
        minWidth: '30rem',
        height: '240px',
        flex: '1 1 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid black',
        margin: '0 7.5px 15px',
        position: 'relative',
        overflow: 'hidden'
      }}
      onClick={() => history.push(`/${linkUrl}`)}
    >
      <div
        className="directory-item--image"
        style={{
          width: '100%',
          height: '100%',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundImage: `url(${imageUrl})`
        }}
      />
      <button
        className="directory-item--title"
        style={{
          position: 'absolute',
          width: '80%',
          height: '90px',
          padding: '0 25px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          border: '1px solid black',
          backgroundColor: 'white',
          opacity: '0.7',
          fontSize: '22px',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          cursor: 'pointer',
          bottom: '50px'
        }}
        onClick={() => history.push(`/${linkUrl}`)}
      >
        {title}
      </button>
    </div>
  );
}

export default DirectoryItem;
