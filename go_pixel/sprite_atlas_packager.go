package gopixel

import "fmt"

type Rect struct { X int `json:"x"`; Y int `json:"y"`; W int `json:"w"`; H int `json:"h"` }
type Frame struct { Frame Rect `json:"frame"`; Rotated bool `json:"rotated"`; Trimmed bool `json:"trimmed"`; SpriteSourceSize Rect `json:"spriteSourceSize"`; SourceSize struct{W int `json:"w"`;H int `json:"h"`} `json:"sourceSize"` }
type Atlas struct { Frames map[string]Frame `json:"frames"`; Meta struct{App string `json:"app"`;Version string `json:"version"`;Image string `json:"image"`;Format string `json:"format"`;Size struct{W int `json:"w"`;H int `json:"h"`} `json:"size"`;Scale string `json:"scale"`} `json:"meta"` }
func PackAtlas(count,width,height,columns int) Atlas { if columns<1 { columns=1 }; rows:=(count+columns-1)/columns; a:=Atlas{Frames:map[string]Frame{}};for i:=0;i<count;i++{x,y:=(i%columns)*width,(i/columns)*height;a.Frames[fmt.Sprintf("frame_%d",i+1)]=Frame{Frame:Rect{x,y,width,height},SpriteSourceSize:Rect{0,0,width,height},SourceSize:struct{W int `json:"w"`;H int `json:"h"`}{width,height}}};a.Meta.App="Pixel Forge";a.Meta.Version="1.0";a.Meta.Image="spritesheet.png";a.Meta.Format="RGBA8888";a.Meta.Size.W=columns*width;a.Meta.Size.H=rows*height;a.Meta.Scale="1";return a }
