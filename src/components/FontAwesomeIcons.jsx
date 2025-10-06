import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { byPrefixAndName } from '@awesome.me/kit-KIT_CODE/icons'

export const FontAwesomeIcon = () => {
    return (
        <div>
        {/* Font Awesome Classic Solid (fas) icon */}
        <FontAwesomeIcon icon={byPrefixAndName.fas['house']} />
  
        {/* Font Awesome Classic Regular (far) icon */}
        <FontAwesomeIcon icon={byPrefixAndName.far['circle-user']} />
  
        {/* Custom Icon */}
        <FontAwesomeIcon icon={byPrefixAndName.fak['my-icon']} />
      </div>
    );
}