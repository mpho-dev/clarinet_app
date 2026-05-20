import { useMemo } from 'react';
import type { KeyId } from '../types';

interface ClarinetDiagramProps {
  pressedKeys: KeyId[];
}

export function ClarinetDiagram({ pressedKeys }: ClarinetDiagramProps) {
  const pressedSet = useMemo(
    () => new Set(pressedKeys),
    [pressedKeys]
  );

  return (
    <div className="w-full max-w-[280px] mx-auto">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 260 550"
        className="w-full h-auto"
        role="img"
        aria-label="Clarinet fingering diagram"
      >
        <defs>
          <style>
            {`.key-pressed { 
                fill: currentColor; 
                stroke: currentColor;
                transition: all 0.15s ease-out;
              }
              .key-open { 
                fill: none; 
                stroke: currentColor;
                transition: all 0.15s ease-out;
              }
              .key-pressed.dark { color: #f5f5f5; }
              .key-open.dark { color: #525252; }
              .text-dark { color: #f5f5f5; }
              
              /* Subtle gradient for pressed keys */
              .key-pressed.gradient-pressed {
                fill: url(#keyGradient);
              }
            `}
          </style>
          <linearGradient id="keyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.9"/>
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.7"/>
          </linearGradient>
        </defs>
        
        <g className="text-gray-800 dark:text-gray-200">
          {/* A, A-flat keys */}
          <g id="aaflat">
            <path
              id="akey"
              className={pressedSet.has('akey') ? 'key-pressed' : 'key-open'}
              d="M138.58 71.55C141.8634 71.60563 145.5272 68.392 146.8325 64.5526C152.9966 46.4216 145.2289 28.6266 138.58 25.2816C131.931 28.9406 124.163 46.7356 130.3275 64.8666C131.6328 68.706 135.2966 71.6054 138.58 71.5497"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="aflat"
              className={pressedSet.has('aflat') ? 'key-pressed' : 'key-open'}
              d="M167.24 24.234C172.9393 29.4641 173.9518 37.938 172.6824 45.202C170.667 57.318 166.5491 68.855 168.186 81.873C169.3169 87.459 171.7801 94.303 177.1486 97.07C182.1816 98.5505 185.7645 94.7154 187.8616 88.6401C190.9225 79.6713 190.4945 70.0021 189.777 60.6951C188.1194 47.3941 182.3996 35.0301 175.805 23.5141C174.545 20.9589 172.1218 17.8525 168.8947 18.6969C166.6994 19.31111 165.465 22.5557 167.2407 24.2337"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* Thumb keys */}
          <g id="thumb">
            <path
              id="register"
              className={pressedSet.has('register') ? 'key-pressed' : 'key-open'}
              d="M84.0 6.3622C78.2778 37.7662 72.556 60.6062 75.4168 86.3002C76.07071 92.7971 80.1209 103.5292 84.0 103.4302C88.184 103.32316 91.8096 93.2482 92.5832 86.3002C95.4443 60.6062 89.7221 37.7662 84.0 6.3622"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="lthumb"
              className={pressedSet.has('lthumb') ? 'key-pressed' : 'key-open'}
              d="M84.0 154.92C95.581 154.92 105.0 145.5011 105.0 133.92C105.0 122.3389 95.5811 112.92 84.0 112.92C72.419 112.92 63.0 122.3389 63.0 133.92C63.0 145.5011 72.4189 154.92 84.0 154.92"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* Left hand fingers */}
          <path
            id="l1"
            className={pressedSet.has('l1') ? 'key-pressed' : 'key-open'}
            d="M138.58 124.36C150.161 124.36 159.58 114.9411 159.58 103.36C159.58 91.779 150.1611 82.36 138.58 82.36C126.9989 82.36 117.58 91.7789 117.58 103.36C117.58 114.941 126.9989 124.36 138.58 124.36"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            id="l2"
            className={pressedSet.has('l2') ? 'key-pressed' : 'key-open'}
            d="M138.58 185.47C150.161 185.47 159.58 176.0511 159.58 164.47C159.58 152.8889 150.1611 143.47 138.58 143.47C126.9989 143.47 117.58 152.8889 117.58 164.47C117.58 176.0511 126.9989 185.47 138.58 185.47"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            id="lsliver"
            className={pressedSet.has('lsliver') ? 'key-pressed' : 'key-open'}
            d="M145.64 197.54C149.9316 203.2051 192.964 190.3018 190.825 185.701C183.7328 184.2327 142.14 191.7105 145.64 197.54"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            id="l3"
            className={pressedSet.has('l3') ? 'key-pressed' : 'key-open'}
            d="M138.58 245.47C150.161 245.47 159.58 236.0511 159.58 224.47C159.58 212.8889 150.1611 203.47 138.58 203.47C126.9989 203.47 117.58 212.8889 117.58 224.47C117.58 236.0511 126.9989 245.47 138.58 245.47"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Left little finger keys */}
          <g id="lpinky">
            <path
              id="lfsharpcsharp"
              className={pressedSet.has('lfsharpcsharp') ? 'key-pressed' : 'key-open'}
              d="M203.38 359.92C204.31958 357.745 204.04853 355.0396 205.1412 352.6717C206.05513 350.8728 209.58 348.7931 211.7446 345.1734C216.9104 336.5349 217.2077 327.2554 216.0927 318.6554C214.8418 309.0071 209.1106 298.7204 203.5297 298.7554C201.5087 298.7681 200.0581 299.42995 199.0309 301.7547C198.0037 304.0795 197.4443 307.3374 197.1128 311.0026C196.44988 318.3329 196.71174 327.3496 196.71174 333.6046C196.71174 333.6046 196.63004 359.9676 196.63004 359.9676C197.92654 359.9463 203.87104 360.19724 203.37964 359.9207"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="lfc"
              className={pressedSet.has('lfc') ? 'key-pressed' : 'key-open'}
              d="M194.82 290.53C203.955 298.1804 231.624 291.6526 229.446 281.8254C224.8434 269.6344 195.29 278.7444 194.82 290.53"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="leb"
              className={pressedSet.has('leb') ? 'key-pressed' : 'key-open'}
              d="M185.0 360.0C184.71244 359.9445 184.49308 346.557 184.49433 345.965C184.49433 343.025 182.15273 341.6582 181.23883 339.8593C180.32493 338.0604 178.80003 335.9807 176.63543 332.361C171.46963 323.7225 171.17233 314.443 172.28733 305.843C173.53823 296.1947 179.26943 285.908 184.85033 285.943C186.87133 285.9557 188.32193 286.61755 189.34913 288.9423C190.37633 291.2671 190.93573 294.525 191.26723 298.1902C191.93015 305.5205 191.66829 314.5372 191.66829 320.7922C191.66829 320.7922 191.74999 360.0472 191.74999 360.0472C191.74999 360.0472 185.00039 360.0003 185.00039 360.0003"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="csharp"
              className={pressedSet.has('csharp') ? 'key-pressed' : 'key-open'}
              d="M147.73 254.78C162.881 258.854 173.899 262.9281 186.295 260.891C189.4294 260.42543 194.6068 257.5418 194.5589 254.78C194.5073 251.8011 189.6469 249.2198 186.295 248.669C173.899 246.632 162.881 250.706 147.73 254.78"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* Separator line */}
          <path
            id="separator"
            className="key-open"
            d="M157.23 268.22C157.23 268.22 119.916 268.22 119.916 268.22"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Right side keys */}
          <g id="rside">
            <path
              id="trill1"
              className={pressedSet.has('trill1') ? 'key-pressed' : 'key-open'}
              d="M103.06 243.64C103.06 247.2522 97.8409 250.1603 91.358 250.1603C84.8751 250.1603 79.656 247.2523 79.656 243.64C79.656 240.0278 84.8751 237.1197 91.358 237.1197C97.8409 237.1197 103.06 240.0277 103.06 243.64"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="trill2"
              className={pressedSet.has('trill2') ? 'key-pressed' : 'key-open'}
              d="M103.06 260.27C103.06 263.8822 97.8409 266.7903 91.358 266.7903C84.8751 266.7903 79.656 263.8822 79.656 260.27C79.656 256.6578 84.8751 253.7497 91.358 253.7497C97.8409 253.7497 103.06 256.6578 103.06 260.27"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="sidefsharpcsharp"
              className={pressedSet.has('sidefsharpcsharp') ? 'key-pressed' : 'key-open'}
              d="M104.69 276.89C104.69 280.5022 98.7432 283.4103 91.356 283.4103C83.9688 283.4103 78.022 280.5023 78.022 276.89C78.022 273.2778 83.9688 270.3697 91.356 270.3697C98.7432 270.3697 104.69 273.2777 104.69 276.89"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="sidedsharpasharp"
              className={pressedSet.has('sidedsharpasharp') ? 'key-pressed' : 'key-open'}
              d="M104.69 293.52C104.69 297.1322 98.7432 300.0403 91.356 300.0403C83.9688 300.0403 78.022 297.1323 78.022 293.52C78.022 289.9078 83.9688 286.9997 91.356 286.9997C98.7432 286.9997 104.69 289.9077 104.69 293.52"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>

          {/* Right hand fingers */}
          <path
            id="r1"
            className={pressedSet.has('r1') ? 'key-pressed' : 'key-open'}
            d="M138.58 332.96C150.161 332.96 159.58 323.5411 159.58 311.96C159.58 300.3789 150.1611 290.96 138.58 290.96C126.9989 290.96 117.58 300.3789 117.58 311.96C117.58 323.5411 126.9989 332.96 138.58 332.96"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            id="r2"
            className={pressedSet.has('r2') ? 'key-pressed' : 'key-open'}
            d="M138.58 394.08C150.161 394.08 159.58 384.6611 159.58 373.08C159.58 361.4989 150.1611 352.08 138.58 352.08C126.9989 352.08 117.58 361.4989 117.58 373.08C117.58 384.6611 126.9989 394.08 138.58 394.08"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            id="rsliver"
            className={pressedSet.has('rsliver') ? 'key-pressed' : 'key-open'}
            d="M137.03 405.36C132.7384 411.0251 89.706 398.1218 91.845 393.521C98.9372 392.0527 140.53 399.5305 137.03 405.36"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            id="r3"
            className={pressedSet.has('r3') ? 'key-pressed' : 'key-open'}
            d="M138.58 453.47C150.161 453.47 159.58 444.0511 159.58 432.47C159.58 420.8889 150.1611 411.47 138.58 411.47C126.9989 411.47 117.58 420.8889 117.58 432.47C117.58 444.0511 126.9989 453.47 138.58 453.47"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Right little finger keys */}
          <g id="rpinky">
            <path
              id="rfsharpcsharp"
              className={pressedSet.has('rfsharpcsharp') ? 'key-pressed' : 'key-open'}
              d="M91.070312 458.26953C83.462266 458.18563 77.777031 460.17375 77.429688 465.15625C74.353727 480.96609 115.06852 489.46362 128.64062 483.50195C115.48448 480.45545 103.68233 473.93656 105.39062 465.15625C105.51576 463.36128 106.33865 461.95745 107.68945 460.89648C101.96504 459.29594 96.099091 458.32498 91.070312 458.26953"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="reb"
              className={pressedSet.has('reb') ? 'key-pressed' : 'key-open'}
              d="M91.070312 487.89844C83.462266 487.81454 77.777031 489.80266 77.429688 494.78516C74.353727 510.59499 115.06852 519.09448 128.64062 513.13281C115.48448 510.08631 103.68233 503.56547 105.39062 494.78516C105.51576 492.99019 106.33865 491.58831 107.68945 490.52734C101.96504 488.9268 96.099091 487.95389 91.070312 487.89844"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="rgsharpdsharp"
              className={pressedSet.has('rgsharpdsharp') ? 'key-pressed' : 'key-open'}
              d="M160.84 479.11C158.3383 492.176 101.785 483.685 105.39 465.156C106.5015 449.212 162.261 463.9237 160.84 479.11C160.84 479.11 160.84 479.11 160.84 479.11"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              id="rfc"
              className={pressedSet.has('rfc') ? 'key-pressed' : 'key-open'}
              d="M160.84 508.74C158.3383 521.806 101.785 513.315 105.39 494.786C106.5015 478.842 162.261 493.5537 160.84 508.74C160.84 508.74 160.84 508.74 160.84 508.74"
              strokeWidth="3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>


        </g>
      </svg>
    </div>
  );
}